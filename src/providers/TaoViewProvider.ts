import * as vscode from 'vscode';
import { isDuration, isWebviewMessage, WebviewMessage } from '../core/messages';
import { TaoElement } from '../core/tao';
import { TaoTimer, TIMER_DEFAULTS, TimerSnapshot } from '../core/TaoTimer';
import { TaoProductivity } from '../core/TaoProductivity';
import { InsightRange, isTaskTitle } from '../core/productivity';
import {
  defaultCollections,
  normalizeCollections,
  taskCollections,
  TASK_PAGE_SIZE,
} from '../core/collections';
import { establishedMessage, getSidebarCopy, isLanguage, Language, SidebarCopy } from '../i18n';
import { TaoStorage } from '../storage/TaoStorage';
import { renderPage } from '../webview/render';
import {
  formatFocus,
  renderInsightsContent,
  renderSessionTask,
  renderTaskList,
} from '../webview/productivity';

export class TaoViewProvider implements vscode.WebviewViewProvider, vscode.Disposable {
  private view?: vscode.WebviewView;
  private cyclePanel?: vscode.WebviewPanel;
  private viewDisposables: vscode.Disposable[] = [];
  private panelDisposables: vscode.Disposable[] = [];
  private changingAffinity = false;
  private readonly timer: TaoTimer;
  private readonly configurationListener: vscode.Disposable;
  private readonly checkpointInterval: ReturnType<typeof setInterval>;
  private insightsRange: InsightRange = 7;
  private collections = defaultCollections();
  private feature?: 'tao' | 'timer' | 'tasks' | 'insights';
  private viewReady = false;
  private productivityError = false;

  constructor(
    private readonly extensionUri: vscode.Uri,
    private readonly storage: TaoStorage,
    private readonly productivity: TaoProductivity,
  ) {
    this.timer = new TaoTimer(
      (snapshot) => this.onTimerChanged(snapshot),
      (element) =>
        void vscode.window.showInformationMessage(this.copy.timer.messages[element].completed),
    );
    if (storage.affinity) this.timer.select(storage.affinity, this.durationFor(storage.affinity));
    this.configurationListener = vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration('taoBalance.language')) this.refresh();
      if (event.affectsConfiguration('taoBalance.timer.durationByTao') && this.storage.affinity) {
        if (this.timer.snapshot.status === 'idle') {
          this.timer.reset(this.durationFor(this.storage.affinity));
        } else {
          this.publishTimer();
        }
      }
    });
    this.checkpointInterval = setInterval(() => {
      if (this.timer.snapshot.status === 'running')
        void this.recordProductivity(this.timer.snapshot);
    }, 15000);
  }

  private get configuration(): vscode.WorkspaceConfiguration {
    return vscode.workspace.getConfiguration('taoBalance');
  }

  private get language(): Language {
    const language = this.configuration.get<unknown>('language');
    return isLanguage(language) ? language : 'auto';
  }

  private get copy(): SidebarCopy {
    return getSidebarCopy(this.language, vscode.env.language);
  }

  resolveWebviewView(view: vscode.WebviewView): void {
    this.disposeViewListeners();
    this.viewReady = false;
    this.view = view;
    this.configure(view.webview);
    this.viewDisposables.push(
      view.webview.onDidReceiveMessage((message: unknown) => void this.handleMessage(message)),
      view.onDidDispose(() => {
        this.view = undefined;
        this.disposeViewListeners();
      }),
    );
    this.refresh();
  }

  async open(): Promise<void> {
    await vscode.commands.executeCommand('taoBalance.sidebar.focus');
  }

  async openFeature(feature: 'tao' | 'timer' | 'tasks' | 'insights'): Promise<void> {
    this.feature = feature;
    await this.open();
    if (this.viewReady) {
      void this.view?.webview.postMessage({ type: 'focusFeature', feature });
      this.feature = undefined;
    }
  }

  async chooseLanguage(): Promise<void> {
    const items: Array<
      vscode.QuickPickItem & {
        language: Language;
      }
    > = [
      {
        label: this.copy.autoLanguage,
        language: 'auto',
      },
      {
        label: 'English',
        language: 'en',
      },
      {
        label: 'Português brasileiro',
        language: 'pt-BR',
      },
      {
        label: 'Español',
        language: 'es',
      },
    ];
    const selected = await vscode.window.showQuickPick(items, {
      placeHolder: this.copy.languagePicker,
    });
    if (selected) await this.setLanguage(selected.language);
  }

  private async setLanguage(language: Language): Promise<void> {
    try {
      await this.configuration.update('language', language, vscode.ConfigurationTarget.Global);
    } catch {
      void vscode.window.showErrorMessage(this.copy.languageError);
      this.refresh();
    }
  }

  showCycle(): void {
    if (this.cyclePanel) {
      this.cyclePanel.reveal();
      return;
    }
    const panel = vscode.window.createWebviewPanel(
      'taoBalance.cycle',
      this.copy.cycleHeading,
      vscode.ViewColumn.Active,
      {},
    );
    this.cyclePanel = panel;
    this.configure(panel.webview);
    this.panelDisposables.push(
      panel.webview.onDidReceiveMessage((message: unknown) => void this.handleMessage(message)),
      panel.onDidDispose(() => {
        this.cyclePanel = undefined;
        for (const disposable of this.panelDisposables.splice(0)) disposable.dispose();
      }),
    );
    panel.webview.html = this.html(panel.webview, true);
  }

  private async handleMessage(message: unknown): Promise<void> {
    if (!isWebviewMessage(message)) return;
    switch (message.type) {
      case 'collectionPage':
        this.collections[message.group] = message.page;
        this.publishProductivity(message.group !== 'days');
        break;
      case 'taskSearch':
        this.collections.query = message.query;
        this.collections.pending = 0;
        this.collections.completed = 0;
        this.publishProductivity(true);
        break;
      case 'productivityReady':
        this.viewReady = true;
        this.publishProductivity(true);
        if (this.feature)
          void this.view?.webview.postMessage({ type: 'focusFeature', feature: this.feature });
        this.feature = undefined;
        break;
      case 'insightsRange':
        this.insightsRange = message.range;
        this.collections.days = 0;
        this.publishProductivity(false);
        break;
      case 'task':
        await this.handleTask(message);
        break;
      case 'confirmAffinity':
        await this.establish(message.element);
        break;
      case 'viewCycle':
        this.showCycle();
        break;
      case 'setLanguage':
        await this.setLanguage(message.language);
        break;
      case 'timer':
        await this.handleTimer(message);
        break;
    }
  }

  private async establish(element: TaoElement): Promise<void> {
    if (this.changingAffinity || this.storage.affinity) return;
    this.changingAffinity = true;
    const copy = this.copy;
    try {
      const confirm: vscode.MessageItem = {
        title: copy.establish,
      };
      const result = await vscode.window.showInformationMessage(
        copy.confirmTitle,
        {
          modal: true,
          detail: copy.elements[element].confirmation,
        },
        confirm,
        {
          title: copy.cancel,
          isCloseAffordance: true,
        },
      );
      if (result !== confirm) return;
      await this.storage.establish(element);
      this.timer.select(element, this.durationFor(element));
      this.refresh();
      void vscode.window.showInformationMessage(establishedMessage(this.copy, element));
    } catch {
      void this.view?.webview.postMessage({
        type: 'affinityError',
        message: this.copy.saveError,
      });
      void vscode.window.showErrorMessage(this.copy.saveError);
    } finally {
      this.changingAffinity = false;
      void this.view?.webview.postMessage({
        type: 'confirmationFinished',
      });
    }
  }

  async reset(): Promise<void> {
    if (this.changingAffinity) return;
    const affinity = this.storage.affinity;
    if (!affinity) {
      void vscode.window.showInformationMessage(this.copy.noAffinity);
      await this.open();
      return;
    }
    this.changingAffinity = true;
    const copy = this.copy;
    try {
      const confirm: vscode.MessageItem = {
        title: copy.reset,
      };
      const result = await vscode.window.showWarningMessage(
        copy.resetTitle,
        {
          modal: true,
          detail: copy.elements[affinity].release,
        },
        confirm,
        {
          title: copy.cancel,
          isCloseAffordance: true,
        },
      );
      if (result !== confirm) return;
      await this.productivity.recordTimer(this.timer.snapshot);
      await this.storage.reset();
      this.timer.reset(this.durationFor(affinity));
      this.refresh(true);
      void vscode.window.showInformationMessage(this.copy.resetDone);
    } catch {
      void vscode.window.showErrorMessage(this.copy.resetError);
    } finally {
      this.changingAffinity = false;
    }
  }

  private durationFor(element: TaoElement): number {
    const durations = this.configuration.get<Record<string, unknown>>('timer.durationByTao');
    const duration = durations && typeof durations === 'object' ? durations[element] : undefined;
    return isDuration(duration) ? duration : TIMER_DEFAULTS[element];
  }

  private async handleTimer(
    message: Extract<
      WebviewMessage,
      {
        type: 'timer';
      }
    >,
  ): Promise<void> {
    const affinity = this.storage.affinity;
    if (!affinity || this.changingAffinity) return;
    switch (message.action) {
      case 'start':
        this.timer.start(message.minutes!);
        break;
      case 'pause':
        this.timer.pause();
        break;
      case 'resume':
        this.timer.resume();
        break;
      case 'reset':
        await this.recordProductivity(this.timer.snapshot);
        this.timer.reset(this.durationFor(affinity));
        break;
      case 'sync':
        this.publishTimer();
        break;
      case 'saveDuration':
        try {
          const durations = Object.fromEntries(
            Object.keys(TIMER_DEFAULTS).map((element) => [
              element,
              this.durationFor(element as TaoElement),
            ]),
          );
          await this.configuration.update(
            'timer.durationByTao',
            {
              ...durations,
              [affinity]: message.minutes,
            },
            vscode.ConfigurationTarget.Global,
          );
          void this.view?.webview.postMessage({
            type: 'timerNotice',
            message: this.copy.timer.saved.replace('{element}', this.copy.elements[affinity].name),
          });
        } catch {
          void this.view?.webview.postMessage({
            type: 'timerNotice',
            message: this.copy.timer.saveError,
          });
          void vscode.window.showErrorMessage(this.copy.timer.saveError);
        }
        break;
    }
  }

  private publishTimer(snapshot = this.timer.snapshot): void {
    const affinity = this.storage.affinity;
    if (affinity) {
      void this.view?.webview.postMessage({
        type: 'timerUpdated',
        snapshot,
        defaultMinutes: this.durationFor(affinity),
      });
    }
  }

  private onTimerChanged(snapshot: TimerSnapshot): void {
    this.publishTimer(snapshot);
    void this.recordProductivity(snapshot);
  }

  private async recordProductivity(snapshot: TimerSnapshot): Promise<void> {
    try {
      await this.productivity.recordTimer(snapshot);
      this.productivityError = false;
      this.publishProductivity(false);
    } catch {
      if (!this.productivityError)
        void vscode.window.showErrorMessage(this.copy.productivity.saveError);
      this.productivityError = true;
    }
  }

  private publishProductivity(includeTasks: boolean, celebrate?: string): void {
    const affinity = this.storage.affinity;
    if (!affinity || !this.view) return;
    const timer = this.timer.snapshot;
    const state = this.productivity.view(timer);
    this.collections = normalizeCollections(this.collections, state, this.insightsRange);

    void this.view.webview.postMessage({
      type: 'productivityUpdated',
      tasksHtml: includeTasks
        ? renderTaskList(this.copy, affinity, state, this.collections)
        : undefined,
      insightsHtml: renderInsightsContent(
        this.copy,
        affinity,
        this.productivity.insights(this.insightsRange, timer),
        this.collections,
      ),
      sessionTaskHtml: renderSessionTask(this.copy, state, timer),
      range: this.insightsRange,
      totalTasks: state.tasks.length,
      taskFocus: Object.fromEntries(
        state.tasks.map((task) => [task.id, formatFocus(task.focusMs, this.copy)]),
      ),
      celebrate,
    });
  }

  private async handleTask(message: Extract<WebviewMessage, { type: 'task' }>): Promise<void> {
    const affinity = this.storage.affinity;
    if (!affinity) return;
    const copy = this.copy.productivity;
    let success = true;

    try {
      switch (message.action) {
        case 'create': {
          const id = await this.productivity.createTask(message.title, message.priority);
          this.collections.query = '';
          this.revealTask(id);
          break;
        }
        case 'select':
          await this.productivity.selectTask(message.id);
          break;
        case 'priority': {
          const task = this.productivity.snapshot.tasks.find((task) => task.id === message.id);
          if (task) {
            await this.productivity.editTask(task.id, task.title, message.priority);
            this.revealTask(task.id);
          }
          break;
        }
        case 'edit': {
          const task = this.productivity.snapshot.tasks.find((task) => task.id === message.id);
          if (!task) return;
          const title = await vscode.window.showInputBox({
            title: copy.editTitle,
            value: task.title,
            ignoreFocusOut: true,
            validateInput: (value) => (isTaskTitle(value) ? undefined : copy.invalidTitle),
          });
          if (title !== undefined) await this.productivity.editTask(task.id, title, task.priority);
          break;
        }
        case 'delete': {
          const task = this.productivity.snapshot.tasks.find((task) => task.id === message.id);
          if (!task) return;
          const confirm: vscode.MessageItem = { title: copy.remove };
          const result = await vscode.window.showWarningMessage(
            copy.removeTitle,
            { modal: true, detail: copy.removeDetail.replace('{title}', task.title) },
            confirm,
            { title: copy.cancel, isCloseAffordance: true },
          );
          if (result === confirm) await this.productivity.deleteTask(task.id);
          break;
        }
        case 'complete':
          await this.productivity.completeTask(message.id, message.completed);
          this.revealTask(message.id);
          if (message.completed)
            void this.view?.webview.postMessage({
              type: 'taskNotice',
              message: copy.nature[affinity].completed,
            });
          break;
      }
    } catch {
      success = false;
      void this.view?.webview.postMessage({ type: 'taskNotice', message: copy.saveError });
      void vscode.window.showErrorMessage(copy.saveError);
    } finally {
      this.publishProductivity(
        true,
        success && message.action === 'complete' && message.completed ? message.id : undefined,
      );
      void this.view?.webview.postMessage({ type: 'taskResult', action: message.action, success });
    }
  }

  private configure(webview: vscode.Webview): void {
    webview.options = {
      enableScripts: true,
      localResourceRoots: [vscode.Uri.joinPath(this.extensionUri, 'media')],
    };
  }

  private revealTask(id: string): void {
    const tasks = taskCollections(this.productivity.snapshot, this.collections.query);
    for (const group of ['pending', 'completed'] as const) {
      const index = tasks[group].findIndex((task) => task.id === id);
      if (index !== -1) this.collections[group] = Math.floor(index / TASK_PAGE_SIZE);
    }
  }

  private html(webview: vscode.Webview, cycleOnly = false, clearDraft = false): string {
    this.collections = normalizeCollections(
      this.collections,
      this.productivity.snapshot,
      this.insightsRange,
    );
    const uri = (file: string) =>
      webview.asWebviewUri(vscode.Uri.joinPath(this.extensionUri, 'media', file)).toString();
    return renderPage({
      copy: this.copy,
      language: this.language,
      cspSource: webview.cspSource,
      stylesheet: uri('sidebar.css'),
      script: uri('sidebar.js'),
      affinity: this.storage.affinity,
      cycleOnly,
      clearDraft,
      timer: this.timer.snapshot,
      defaultMinutes: this.storage.affinity ? this.durationFor(this.storage.affinity) : 25,
      productivity: this.productivity.view(this.timer.snapshot),
      insights: this.productivity.insights(this.insightsRange, this.timer.snapshot),
      insightsRange: this.insightsRange,
      collections: this.collections,
    });
  }

  private refresh(clearDraft = false): void {
    if (this.view) {
      this.viewReady = false;
      this.view.title = this.storage.affinity
        ? this.copy.titles.identity
        : this.copy.titles.discovery;
      this.view.webview.html = this.html(this.view.webview, false, clearDraft);
    }
    if (this.cyclePanel) {
      this.cyclePanel.title = this.copy.cycleHeading;
      this.cyclePanel.webview.html = this.html(this.cyclePanel.webview, true);
    }
  }

  private disposeViewListeners(): void {
    for (const disposable of this.viewDisposables.splice(0)) disposable.dispose();
  }

  dispose(): void {
    clearInterval(this.checkpointInterval);
    this.configurationListener.dispose();
    this.timer.dispose();
    this.disposeViewListeners();
    this.cyclePanel?.dispose();
    for (const disposable of this.panelDisposables.splice(0)) disposable.dispose();
  }

  async shutdown(): Promise<void> {
    clearInterval(this.checkpointInterval);
    this.timer.pause();
    await this.recordProductivity(this.timer.snapshot);
    await this.productivity.interrupt();
    this.timer.dispose();
  }
}
