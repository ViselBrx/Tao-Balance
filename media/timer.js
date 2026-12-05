export function setupTimer(vscode) {
  const section = document.querySelector('[data-timer]');

  if (!section) return;

  const form = section.querySelector('form');
  const input = section.querySelector('input');
  const output = section.querySelector('[role="timer"]');
  const progress = section.querySelector('progress');
  const notice = section.querySelector('[data-timer-notice]');
  const control = (action) => section.querySelector(`[data-timer-action="${action}"]`);

  let snapshot = {
    status: section.dataset.status,
    durationMs: Number(section.dataset.durationMs),
    remainingMs: Number(section.dataset.remainingMs),
  };
  let receivedAt = performance.now();
  let interval;
  let defaultDuration = Number(section.dataset.defaultMinutes);
  let resetRequested = false;

  function draw() {
    const elapsed = snapshot.status === 'running' ? performance.now() - receivedAt : 0;
    const chosen = input.valueAsNumber;
    const preview =
      snapshot.status === 'idle' && Number.isInteger(chosen) && chosen >= 1 && chosen <= 240;
    const remaining = preview ? chosen * 60000 : Math.max(0, snapshot.remainingMs - elapsed);
    const seconds = Math.ceil(remaining / 1000);
    const minutes = Math.floor(seconds / 60)
      .toString()
      .padStart(2, '0');

    output.textContent = `${minutes}:${(seconds % 60).toString().padStart(2, '0')}`;
    progress.value = preview
      ? 0
      : snapshot.durationMs > 0
        ? 1 - remaining / snapshot.durationMs
        : 0;
  }

  function scheduleDraw() {
    clearInterval(interval);
    interval = undefined;
    draw();

    if (
      snapshot.status === 'running' &&
      !document.hidden &&
      !section.closest('[data-pane]')?.hidden
    )
      interval = setInterval(draw, 250);
  }

  function update(next, defaultMinutes) {
    const previousStatus = snapshot.status;
    snapshot = next;
    receivedAt = performance.now();
    section.dataset.status = next.status;

    const active = next.status === 'running' || next.status === 'paused';

    input.disabled = active;
    control('start').hidden = active;
    control('start').disabled = false;
    control('pause').hidden = next.status !== 'running';
    control('resume').hidden = next.status !== 'paused';
    control('saveDuration').disabled = active;

    section.querySelectorAll('[data-timer-state]').forEach((state) => {
      state.hidden = state.dataset.timerState !== next.status;
    });

    if (
      next.status === 'idle' &&
      Number.isInteger(defaultMinutes) &&
      (resetRequested || previousStatus !== 'idle' || defaultMinutes !== defaultDuration)
    )
      input.value = defaultMinutes;
    resetRequested = false;
    if (Number.isInteger(defaultMinutes)) defaultDuration = defaultMinutes;

    const indicator = document.querySelector('[data-session-indicator]');
    const indicatorText = document.querySelector('[data-session-indicator-status]');
    if (indicator) indicator.hidden = !active;
    if (indicatorText && active) indicatorText.textContent = indicatorText.dataset[next.status];

    scheduleDraw();
  }

  function chosenDuration() {
    const minutes = input.valueAsNumber;
    const valid = Number.isInteger(minutes) && minutes >= 1 && minutes <= 240;

    input.setCustomValidity(valid ? '' : input.dataset.invalid);

    if (!valid) {
      input.reportValidity();
      return;
    }

    return minutes;
  }

  input.addEventListener('input', () => {
    input.setCustomValidity('');
    draw();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const minutes = chosenDuration();

    if (minutes === undefined) return;

    notice.hidden = true;
    control('start').disabled = true;
    vscode.postMessage({ type: 'timer', action: 'start', minutes });
  });

  for (const action of ['pause', 'resume', 'reset']) {
    control(action).addEventListener('click', () => {
      if (action === 'reset') resetRequested = true;
      notice.hidden = true;
      vscode.postMessage({ type: 'timer', action });
    });
  }

  control('saveDuration').addEventListener('click', () => {
    const minutes = chosenDuration();

    if (minutes !== undefined)
      vscode.postMessage({ type: 'timer', action: 'saveDuration', minutes });
  });

  document.addEventListener('visibilitychange', () => {
    scheduleDraw();

    if (!document.hidden) vscode.postMessage({ type: 'timer', action: 'sync' });
  });

  document.addEventListener('tao:paneChanged', (event) => {
    scheduleDraw();
    if (event.detail?.pane === 'timer' && snapshot.status !== 'idle')
      vscode.postMessage({ type: 'timer', action: 'sync' });
  });

  window.addEventListener('message', (event) => {
    const message = event.data;

    if (message?.type === 'timerUpdated' && message.snapshot) {
      update(message.snapshot, message.defaultMinutes);
    }

    if (message?.type === 'timerNotice' && typeof message.message === 'string') {
      notice.textContent = message.message;
      notice.hidden = false;
    }
  });

  window.addEventListener('pagehide', () => clearInterval(interval));
  update(snapshot);
  vscode.postMessage({ type: 'timer', action: 'sync' });
}
