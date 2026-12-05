export function setupLanguage(vscode) {
  const selector = document.querySelector('[data-language]');

  selector?.addEventListener('change', () => {
    selector.disabled = true;
    vscode.postMessage({ type: 'setLanguage', language: selector.value });
  });
}
