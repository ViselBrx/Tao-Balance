import { CollectionName } from '../core/collections';
import { SidebarCopy } from '../i18n';
import { escapeHtml as e } from './html';

export function pagination(
  copy: SidebarCopy,
  group: CollectionName,
  page: { index: number; last: number; total: number; start: number; items: readonly unknown[] },
  label: string,
): string {
  if (page.last === 0) return '';
  const showing = copy.workspace.showing
    .replace('{start}', String(page.start + 1))
    .replace('{end}', String(page.start + page.items.length))
    .replace('{total}', String(page.total));

  return `<nav class="pagination" aria-label="${e(label)}">
    <button type="button" id="page-${group}-previous" data-page-group="${group}" data-page-index="${page.index - 1}" ${page.index === 0 ? 'disabled' : ''}>${e(copy.workspace.previous)}</button>
    <span tabindex="-1" role="status" aria-live="polite" data-pagination-status="${group}">${e(showing)}</span>
    <button type="button" id="page-${group}-next" data-page-group="${group}" data-page-index="${page.index + 1}" ${page.index === page.last ? 'disabled' : ''}>${e(copy.workspace.next)}</button>
  </nav>`;
}
