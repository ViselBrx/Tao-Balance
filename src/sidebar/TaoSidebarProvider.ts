import * as vscode from 'vscode';
import { getSidebarCopy } from './copy';

export class TaoSidebarProvider implements vscode.WebviewViewProvider {
  constructor(private readonly extensionUri: vscode.Uri) {}

  resolveWebviewView(view: vscode.WebviewView): void {
    const assetsUri = vscode.Uri.joinPath(this.extensionUri, 'Assets');
    const mediaUri = vscode.Uri.joinPath(this.extensionUri, 'media');
    view.webview.options = { localResourceRoots: [assetsUri, mediaUri] };

    const copy = getSidebarCopy();
    const diagram = view.webview.asWebviewUri(vscode.Uri.joinPath(assetsUri, copy.diagramFile));
    const stylesheet = view.webview.asWebviewUri(vscode.Uri.joinPath(mediaUri, 'sidebar.css'));
    const symbols = ['木', '火', '土', '金', '水'];
    const elements = copy.elements.map((name, index) =>
      `<li><span class="element-symbol" aria-hidden="true">${symbols[index]}</span><span>${name}</span></li>`,
    ).join('');

    view.webview.html = `<!DOCTYPE html>
<html lang="${copy.language}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${view.webview.cspSource}; style-src ${view.webview.cspSource};">
  <link rel="stylesheet" href="${stylesheet}">
  <title>Tao Balance</title>
</head>
<body>
  <main class="sidebar">
    <header class="intro">
      <p class="eyebrow">${copy.eyebrow}</p>
      <h1>Tao Balance <span aria-hidden="true">· 五行</span></h1>
      <p class="intro-text">${copy.intro}</p>
    </header>
    <figure class="diagram">
      <img src="${diagram}" alt="${copy.diagramAlt}">
    </figure>
    <section aria-labelledby="elements-heading">
      <h2 id="elements-heading">${copy.elementsHeading}</h2>
      <ul class="elements">${elements}</ul>
    </section>
    <p class="closing">${copy.closing}</p>
  </main>
</body>
</html>`;
  }
}
