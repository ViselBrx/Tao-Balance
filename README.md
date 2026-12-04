# Tao Balance

Esboço de uma extensão para VS Code que complementa visualmente o tema [Hell's Paradise](https://open-vsx.org/extension/hellsparadise/hells-paraside-theme). É um projeto independente e o tema não é necessário para abrir a barra lateral.

Nesta etapa, a extensão adiciona o ícone `Assets/tao.png` à Activity Bar e mostra uma Webview estática na barra lateral com `Assets/taobalance.svg` e os cinco elementos. Os textos seguem o idioma de exibição do VS Code em português, inglês ou espanhol. Ainda não há seleção de afinidade, comandos ou persistência.

## Executar o esboço

1. Execute `npm install` e `npm run compile`.
2. Abra esta pasta no VS Code e pressione `F5` para iniciar uma janela de desenvolvimento de extensão.
3. Clique no ícone Tao Balance na Activity Bar.

O idioma da Webview usa `vscode.env.language`; outros idiomas usam inglês.
