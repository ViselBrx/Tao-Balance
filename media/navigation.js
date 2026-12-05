export function setupNavigation(vscode) {
  const tabs = [...document.querySelectorAll('[data-pane-tab]')];
  const panels = [...document.querySelectorAll('[data-pane]')];
  const headings = {
    tao: 'identity-title',
    timer: 'timer-title',
    tasks: 'tasks-title',
    insights: 'insights-title',
  };

  if (document.body.hasAttribute('data-clear-draft')) {
    vscode.setState({ ...vscode.getState(), activePane: undefined });
  }

  function select(pane, focusHeading = false, scroll = true) {
    const tab = tabs.find((tab) => tab.dataset.paneTab === pane);
    if (!tab) return;
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.pane !== pane;
    });
    tabs.forEach((button) => {
      const selected = button === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    document.body.dataset.activePane = pane;
    vscode.setState({ ...vscode.getState(), activePane: pane });
    if (scroll) window.scrollTo({ top: 0, behavior: 'instant' });
    if (focusHeading) document.getElementById(headings[pane])?.focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent('tao:paneChanged', { detail: { pane } }));
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab.dataset.paneTab));
    tab.addEventListener('keydown', (event) => {
      let target;
      if (event.key === 'ArrowRight') target = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') target = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = tabs.length - 1;
      if (target === undefined) return;
      event.preventDefault();
      select(tabs[target].dataset.paneTab);
      tabs[target].focus({ preventScroll: true });
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest('[data-navigate]') : null;
    if (target) select(target.dataset.navigate, true);
  });
  document.addEventListener('tao:navigate', (event) => select(event.detail?.pane, true));

  window.addEventListener('message', (event) => {
    if (event.data?.type !== 'focusFeature') return;
    if (tabs.length) select(event.data.feature, true);
    else document.querySelector('[data-stage]:not([hidden]) h2')?.focus({ preventScroll: true });
  });

  const saved = vscode.getState()?.activePane;
  select(tabs.some((tab) => tab.dataset.paneTab === saved) ? saved : 'timer', false, false);
}
