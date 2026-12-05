import * as vscode from 'vscode';
import { TaoViewProvider } from './providers/TaoViewProvider';
import { TaoStorage } from './storage/TaoStorage';
import { ProductivityStorage } from './storage/ProductivityStorage';
import { TaoProductivity } from './core/TaoProductivity';
import { getSidebarCopy } from './i18n';

let activeProvider: TaoViewProvider | undefined;

export async function activate(context: vscode.ExtensionContext): Promise<void> {
  const productivity = new TaoProductivity(new ProductivityStorage(context.globalState));
  try {
    await productivity.recover();
  } catch {
    void vscode.window.showErrorMessage(
      getSidebarCopy('auto', vscode.env.language).productivity.saveError,
    );
  }
  const provider = new TaoViewProvider(
    context.extensionUri,
    new TaoStorage(context.globalState),
    productivity,
  );
  activeProvider = provider;
  context.subscriptions.push(
    provider,
    vscode.window.registerWebviewViewProvider('taoBalance.sidebar', provider),
    vscode.commands.registerCommand('taoBalance.open', () => provider.open()),
    vscode.commands.registerCommand('taoBalance.viewTao', () => provider.openFeature('tao')),
    vscode.commands.registerCommand('taoBalance.openTimer', () => provider.openFeature('timer')),
    vscode.commands.registerCommand('taoBalance.resetTao', () => provider.reset()),
    vscode.commands.registerCommand('taoBalance.viewCycle', () => provider.showCycle()),
    vscode.commands.registerCommand('taoBalance.changeLanguage', () => provider.chooseLanguage()),
    vscode.commands.registerCommand('taoBalance.openTasks', () => provider.openFeature('tasks')),
    vscode.commands.registerCommand('taoBalance.openInsights', () =>
      provider.openFeature('insights'),
    ),
  );
}

export async function deactivate(): Promise<void> {
  await activeProvider?.shutdown();
  activeProvider = undefined;
}
