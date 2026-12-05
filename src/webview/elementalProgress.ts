import { TaoElement } from '../core/tao';
import { escapeHtml as e } from './html';

export function elementalProgress(element: TaoElement, value: number, label: string): string {
  const width = Math.max(0, Math.min(1, value)) * 240;
  let drawing = '';

  switch (element) {
    case 'wood':
      drawing =
        '<path d="M2 29Q62 23 120 28T238 26"/>' +
        Array.from({ length: 10 }, (_, i) => {
          const x = 12 + i * 23;
          return `<path d="M${x} 27q4-8 8-14m-6 7q-9 1-10-8 9-1 10 8Zm5-5q-1-9 8-10 2 9-8 10Z"/>`;
        }).join('');
      break;
    case 'fire':
      drawing = Array.from({ length: 12 }, (_, i) => {
        const x = i * 20 + 2;
        return `<path d="M${x + 8} 3c5 8-5 10-2 16l4-7c10 12 7 21-2 21-12 0-12-11-7-17l2 7c4-5 7-10 5-20Z"/>`;
      }).join('');
      break;
    case 'earth':
      drawing = Array.from({ length: 8 }, (_, i) => {
        const x = i * 30;
        return `<path d="m${x} 31 15-25 15 25Zm5-8h20m-16-7h12"/>`;
      }).join('');
      break;
    case 'metal':
      drawing = Array.from({ length: 10 }, (_, i) => {
        const x = i * 24 + 2;
        return `<path d="m${x} 18 10-14 10 14-10 14Zm0 0h20m-10-14v28"/>`;
      }).join('');
      break;
    case 'water':
      drawing =
        '<path d="M0 16Q10 3 20 16T40 16T60 16T80 16T100 16T120 16T140 16T160 16T180 16T200 16T220 16T240 16M0 26Q10 13 20 26T40 26T60 26T80 26T100 26T120 26T140 26T160 26T180 26T200 26T220 26T240 26"/>';
      break;
  }

  return `<svg class="elemental-progress" data-element="${element}" viewBox="0 0 240 36" role="img" aria-label="${e(label)}">
    <g class="progress-track">${drawing}</g>
    <svg width="${width}" height="36" viewBox="0 0 ${width || 1} 36" preserveAspectRatio="xMinYMin slice" overflow="hidden">
      <g class="progress-growth">${drawing}</g>
    </svg>
  </svg>`;
}

export function elementalBar(
  element: TaoElement,
  x: number,
  bottom: number,
  width: number,
  height: number,
): string {
  if (height <= 0) return `<path class="empty-day" d="M${x} ${bottom}h${width}"/>`;

  const y = bottom - height;
  const center = x + width / 2;
  let shape = '';

  switch (element) {
    case 'wood':
      shape = `<path d="M${center} ${bottom}V${y}m0 ${height * 0.55}q-${width} 0-${width * 0.45}-${height * 0.35} ${width} 0 ${width * 0.45} ${height * 0.35}Zm0-${height * 0.3}q${width} 0 ${width * 0.45}-${height * 0.25}-${width} 0-${width * 0.45} ${height * 0.25}Z"/>`;
      break;
    case 'fire':
      shape = `<path d="M${center} ${y}C${x + width * 1.5} ${y + height * 0.45},${x - width * 0.2} ${y + height * 0.4},${x + width * 0.4} ${y + height * 0.6}L${x + width * 0.7} ${y + height * 0.4}C${x + width * 1.4} ${bottom},${x + width * 0.9} ${bottom},${center} ${bottom}C${x - width * 0.35} ${bottom},${x} ${y + height * 0.6},${center} ${y}Z"/>`;
      break;
    case 'earth':
      shape = `<path d="M${x} ${bottom} ${center} ${y} ${x + width} ${bottom}Zm${width * 0.2}-${height * 0.3}h${width * 0.6}m-${width * 0.45}-${height * 0.3}h${width * 0.3}"/>`;
      break;
    case 'metal':
      shape = `<path d="M${center} ${y} ${x + width} ${y + height * 0.18}V${bottom - height * 0.18}L${center} ${bottom} ${x} ${bottom - height * 0.18}V${y + height * 0.18}Zm0 0v${height}M${x} ${y + height * 0.5}h${width}"/>`;
      break;
    case 'water':
      shape = `<path d="M${x} ${y + 4}q${width * 0.25}-8 ${width * 0.5} 0t${width * 0.5} 0V${bottom}H${x}Z"/>`;
      break;
  }

  return `<g class="insight-mark" data-element="${element}">${shape}</g>`;
}
