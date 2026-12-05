import { TAO, TAO_ORDER, TaoElement } from '../core/tao';
import { SidebarCopy } from '../i18n';
import { icon } from './icons';
import { escapeHtml as e } from './html';

export function renderCycle(copy: SidebarCopy, affinity?: TaoElement, prefix = 'cycle'): string {
  const points = TAO_ORDER.map((_, i) => {
    const angle = ((i * 72 - 90) * Math.PI) / 180;
    return {
      x: 160 + 112 * Math.cos(angle),
      y: 155 + 112 * Math.sin(angle),
    };
  });
  function arrow(from: number, to: number, kind: string): string {
    const a = points[from],
      b = points[to];
    const dx = b.x - a.x,
      dy = b.y - a.y,
      length = Math.hypot(dx, dy);
    const start = 29 / length,
      end = 32 / length;
    return `<path class="cycle-edge ${kind}" d="M${a.x + dx * start},${a.y + dy * start} L${b.x - dx * end},${b.y - dy * end}" marker-end="url(#${prefix}-${kind})"/>`;
  }
  const edges = TAO_ORDER.map(
    (id, i) =>
      arrow(i, (i + 1) % 5, 'generation') +
      arrow(i, TAO_ORDER.indexOf(TAO[id].relations.dominance), 'dominance'),
  ).join('');
  const nodes = TAO_ORDER.map((id, i) => {
    const point = points[i];
    const role =
      id === affinity
        ? 'selected'
        : affinity && id === TAO[affinity].relations.antithesis
          ? 'antithesis'
          : '';
    return `<g class="cycle-node ${role}" data-element="${id}" transform="translate(${point.x} ${point.y})"><circle r="26"/><text text-anchor="middle" y="8" class="cycle-symbol">${TAO[id].symbol}</text><text class="cycle-name" text-anchor="middle" y="43">${e(copy.elements[id].name)}</text></g>`;
  }).join('');
  return `<svg class="cycle" viewBox="0 0 320 320" role="img" aria-labelledby="${prefix}-title ${prefix}-desc">
  <title id="${prefix}-title">${e(copy.cycleHeading)}</title><desc id="${prefix}-desc">${e(copy.diagramAlt)}</desc>
  <defs>${['generation', 'dominance'].map((kind) => `<marker id="${prefix}-${kind}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="arrow-${kind}" d="M0 0 8 4 0 8Z"/></marker>`).join('')}</defs>
  <circle class="cycle-orbit" cx="160" cy="155" r="112"/>${edges}
  <g class="cycle-center" transform="translate(142 137) scale(1.5)">${icon('balance').replace(/<svg[^>]*>|<\/svg>/g, '')}</g>${nodes}
 </svg>`;
}

export function cycleLegend(copy: SidebarCopy): string {
  return `<ul class="legend"><li><span class="legend-line"></span>${e(copy.generation)}</li><li><span class="legend-line dashed"></span>${e(copy.dominance)}</li></ul>`;
}

export function cycleTable(copy: SidebarCopy): string {
  return `<div class="table-scroll"><table><thead><tr><th scope="col">${e(copy.titles.affinity)}</th><th scope="col">${e(copy.generation)}</th><th scope="col">${e(copy.titles.dominance)}</th></tr></thead><tbody>${TAO_ORDER.map((id, i) => `<tr><th scope="row">${TAO[id].symbol} ${e(copy.elements[id].name)}</th><td>→ ${e(copy.elements[TAO_ORDER[(i + 1) % 5]].name)}</td><td>→ ${e(copy.elements[TAO[id].relations.dominance].name)}</td></tr>`).join('')}</tbody></table></div>`;
}
