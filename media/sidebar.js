import { setupLanguage } from './language.js';
import { setupTimer } from './timer.js';
import { setupProductivity } from './productivity.js';
import { setupNavigation } from './navigation.js';

(() => {
  'use strict';
  const vscode = acquireVsCodeApi();
  setupLanguage(vscode);
  setupNavigation(vscode);
  setupTimer(vscode);
  setupProductivity(vscode);
  const elements = ['wood', 'fire', 'earth', 'metal', 'water'];
  const stages = [...document.querySelectorAll('[data-stage]')];
  const saved = document.body.hasAttribute('data-clear-draft') ? undefined : vscode.getState();
  let selected = saved && elements.includes(saved.selected) ? saved.selected : undefined;
  let stage = saved && [0, 1, 2].includes(saved.stage) ? saved.stage : 0;
  if (stage === 2 && !selected) stage = 1;
  let busy = false;
  const button = (action) => document.querySelector(`[data-action="${action}"]`);
  const persist = () => vscode.setState({ ...vscode.getState(), selected, stage });

  function select(element) {
    if (!elements.includes(element)) return;
    selected = element;
    document.body.dataset.element = element;
    document.querySelectorAll('input[name="affinity"]').forEach((input) => {
      input.checked = input.value === element;
    });
    document.querySelectorAll('[data-detail]').forEach((detail) => {
      detail.hidden = detail.dataset.detail !== element;
    });
    document.querySelectorAll('[data-choice]').forEach((choice) => {
      choice.hidden = choice.dataset.choice !== element;
    });
    document.getElementById('selection-hint').hidden = true;
    button('choose').disabled = false;
    button('establish').disabled = busy;
    persist();
  }

  function showStage(next, focus = true) {
    stage = next;
    stages.forEach((section) => {
      section.hidden = Number(section.dataset.stage) !== stage;
    });
    document.querySelectorAll('[data-step]').forEach((step) => {
      if (Number(step.dataset.step) === stage) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    persist();
    if (focus) {
      stages[stage].querySelector('h2').focus();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  if (stages.length) {
    if (selected) select(selected);
    showStage(stage, false);
    document.querySelectorAll('input[name="affinity"]').forEach((input) => {
      input.addEventListener('change', () => select(input.value));
    });
    button('begin').addEventListener('click', () => showStage(1));
    button('shore').addEventListener('click', () => showStage(0));
    button('choose').addEventListener('click', () => {
      if (selected) showStage(2);
    });
    button('explore').addEventListener('click', () => {
      if (!busy) showStage(1);
    });
    button('establish').addEventListener('click', () => {
      if (!selected || busy) return;
      busy = true;
      button('establish').disabled = true;
      button('explore').disabled = true;
      document.getElementById('confirmation-error').hidden = true;
      vscode.postMessage({ type: 'confirmAffinity', element: selected });
    });
  } else {
    vscode.setState({ ...vscode.getState(), selected: undefined, stage: undefined });
  }
  button('cycle')?.addEventListener('click', () => vscode.postMessage({ type: 'viewCycle' }));

  window.addEventListener('message', (event) => {
    const message = event.data;
    if (!message || !stages.length) return;
    if (message.type === 'confirmationFinished') {
      busy = false;
      button('establish').disabled = !selected;
      button('explore').disabled = false;
      button('establish').focus();
    }
    if (message.type === 'affinityError' && typeof message.message === 'string') {
      const error = document.getElementById('confirmation-error');
      error.textContent = message.message;
      error.hidden = false;
    }
  });
})();
