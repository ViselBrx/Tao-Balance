import * as vscode from 'vscode';
import { TaoSidebarProvider } from './sidebar/TaoSidebarProvider';

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      'taoBalance.sidebar',
      new TaoSidebarProvider(context.extensionUri),
    ),
  );
}
