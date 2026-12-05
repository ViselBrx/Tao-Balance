export function setupProductivity(vscode) {
  const form = document.querySelector('[data-task-form]');
  const title = document.querySelector('[data-new-task]');
  const priority = document.querySelector('[data-new-priority]');
  const list = document.querySelector('[data-tasks-list]');
  const insightContent = document.querySelector('[data-insights-content]');
  const range = document.querySelector('[data-insights-range]');
  const notice = document.querySelector('[data-task-notice]');
  const composer = document.querySelector('[data-task-composer]');
  const search = document.querySelector('[data-task-search]');
  const searchControl = document.querySelector('[data-task-search-control]');
  let focusTask = false;
  let searchDelay;
  let totalTasks = 0;

  function updateSearch() {
    if (searchControl) searchControl.hidden = totalTasks <= 3 && !search?.value;
  }

  function restoreFocus(previous, fallback) {
    if (!previous || previous.isConnected) return;
    const replacement = previous.id && document.getElementById(previous.id);
    if (replacement && !replacement.disabled) {
      replacement.focus({ preventScroll: true });
      return;
    }
    const group = previous.dataset.pageGroup;
    const status =
      group && document.querySelector(`[data-pagination-status="${CSS.escape(group)}"]`);
    (status || document.getElementById(fallback))?.focus({ preventScroll: true });
  }

  search?.addEventListener('input', () => {
    clearTimeout(searchDelay);
    searchDelay = setTimeout(
      () => vscode.postMessage({ type: 'taskSearch', query: search.value }),
      180,
    );
  });

  function updateTaskActions() {
    const active = document.querySelector('[data-session-task]')?.disabled;
    document.querySelectorAll('[data-task-timer]').forEach((button) => {
      button.disabled = Boolean(active);
    });
  }

  function persistDraft() {
    vscode.setState({
      ...vscode.getState(),
      taskDraft: title?.value,
      priorityDraft: priority?.value,
      composerOpen: composer?.open,
    });
  }

  if (form) {
    const saved = vscode.getState();
    if (composer && typeof saved?.composerOpen === 'boolean') composer.open = saved.composerOpen;
    if (composer && saved?.taskDraft) composer.open = true;
    if (typeof saved?.taskDraft === 'string') title.value = saved.taskDraft.slice(0, 200);
    if (['high', 'normal', 'low'].includes(saved?.priorityDraft))
      priority.value = saved.priorityDraft;

    title.addEventListener('input', () => {
      title.setCustomValidity('');
      persistDraft();
    });
    priority.addEventListener('change', persistDraft);
    composer?.addEventListener('toggle', () => {
      persistDraft();
      if (composer.open && !composer.closest('[data-pane]')?.hidden)
        title.focus({ preventScroll: true });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      title.setCustomValidity(title.value.trim() ? '' : title.dataset.invalid);
      if (!form.reportValidity()) return;
      clearTimeout(searchDelay);
      form.querySelector('button').disabled = true;
      notice.hidden = true;
      vscode.postMessage({
        type: 'task',
        action: 'create',
        title: title.value.trim(),
        priority: priority.value,
      });
    });
  }

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement)) return;

    if (target.matches('[data-task-complete]')) {
      vscode.postMessage({
        type: 'task',
        action: 'complete',
        id: target.dataset.taskComplete,
        completed: target.checked,
      });
    }
    if (target.matches('[data-task-priority]')) {
      vscode.postMessage({
        type: 'task',
        action: 'priority',
        id: target.dataset.taskPriority,
        priority: target.value,
      });
    }
    if (target.matches('[data-session-task]')) {
      vscode.postMessage({ type: 'task', action: 'select', id: target.value || undefined });
    }
    if (target.matches('[data-insights-range]')) {
      vscode.postMessage({ type: 'insightsRange', range: Number(target.value) });
    }
  });

  document.addEventListener('click', (event) => {
    const page = event.target instanceof Element ? event.target.closest('[data-page-group]') : null;
    if (page && !page.disabled) {
      vscode.postMessage({
        type: 'collectionPage',
        group: page.dataset.pageGroup,
        page: Number(page.dataset.pageIndex),
      });
      return;
    }
    const focus =
      event.target instanceof Element ? event.target.closest('[data-task-timer]') : null;
    if (focus && !focus.disabled) {
      focusTask = true;
      vscode.postMessage({ type: 'task', action: 'select', id: focus.dataset.taskTimer });
      return;
    }
    const target =
      event.target instanceof Element
        ? event.target.closest('[data-task-edit], [data-task-delete]')
        : null;
    if (!target) return;
    vscode.postMessage({
      type: 'task',
      action: target.hasAttribute('data-task-edit') ? 'edit' : 'delete',
      id: target.dataset.taskEdit || target.dataset.taskDelete,
    });
  });

  window.addEventListener('message', (event) => {
    const message = event.data;
    if (!message) return;

    if (message.type === 'taskResult' && message.action === 'select' && focusTask) {
      focusTask = false;
      if (message.success)
        document.dispatchEvent(new CustomEvent('tao:navigate', { detail: { pane: 'timer' } }));
    }

    if (message.type === 'taskResult' && form && message.action === 'create') {
      form.querySelector('button').disabled = false;
      if (message.success) {
        title.value = '';
        if (search) search.value = '';
        updateSearch();
        persistDraft();
        title.focus({ preventScroll: true });
      }
    }

    if (message.type === 'taskNotice' && notice && typeof message.message === 'string') {
      notice.textContent = message.message;
      notice.hidden = false;
    }

    if (message.type !== 'productivityUpdated') return;

    if (list && typeof message.tasksHtml === 'string') {
      const previous = document.activeElement;
      const open = [...list.querySelectorAll('details[open]')].map(
        (details) => details.dataset.taskOptions || 'completed',
      );
      list.innerHTML = message.tasksHtml;
      list.querySelectorAll('details').forEach((details) => {
        details.open = open.includes(details.dataset.taskOptions || 'completed');
      });
      if (message.celebrate) {
        const row = list.querySelector(`[data-task-id="${CSS.escape(message.celebrate)}"]`);
        row?.closest('details')?.setAttribute('open', '');
        row?.classList.add('task-celebrate');
        row?.addEventListener('animationend', () => row.classList.remove('task-celebrate'), {
          once: true,
        });
      }
      restoreFocus(previous, 'tasks-title');
    }

    if (insightContent && typeof message.insightsHtml === 'string') {
      const previous = document.activeElement;
      const valuesOpen = insightContent.querySelector('.insight-values')?.open;
      const explanationOpen = insightContent.querySelector('.insight-explanation')?.open;
      insightContent.innerHTML = message.insightsHtml;
      if (valuesOpen) insightContent.querySelector('.insight-values')?.setAttribute('open', '');
      if (explanationOpen)
        insightContent.querySelector('.insight-explanation')?.setAttribute('open', '');
      restoreFocus(previous, 'insights-title');
    }

    const sessionTask = document.querySelector('[data-session-task-container]');
    if (sessionTask && typeof message.sessionTaskHtml === 'string') {
      const focused = sessionTask.contains(document.activeElement);
      sessionTask.innerHTML = message.sessionTaskHtml;
      if (focused) sessionTask.querySelector('select')?.focus({ preventScroll: true });
    }

    if (range && [7, 30].includes(message.range)) range.value = String(message.range);
    if (Number.isInteger(message.totalTasks)) {
      totalTasks = message.totalTasks;
      updateSearch();
    }

    if (message.taskFocus && list) {
      list.querySelectorAll('[data-task-focus]').forEach((value) => {
        const text = message.taskFocus[value.dataset.taskFocus];
        if (typeof text === 'string') value.textContent = text;
      });
    }
    updateTaskActions();
  });

  updateTaskActions();
  window.addEventListener('pagehide', () => clearTimeout(searchDelay));
  if (!document.querySelector('.cycle-page')) vscode.postMessage({ type: 'productivityReady' });
}
