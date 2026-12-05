import { TaoElement } from '../core/tao';

export type IconName = TaoElement | 'balance';

const paths: Record<IconName, string> = {
  wood: '<path d="M12 21V5m0 11L6 10m6 3 6-6M12 6C9 6 6 5 5 2c4 0 7 1 7 4Zm0 5c0-4 3-6 8-6-1 4-4 6-8 6Z"/>',
  fire: '<path d="M13 2c2 6-5 7-3 12 2-1 3-3 4-5 4 3 6 6 4 10-2 4-10 4-12 0-3-5 2-8 2-12 1 2 2 3 2 3s4-3 3-8Z"/>',
  earth: '<path d="m2 16 6-10 5 8 3-5 6 7M3 19h18M7 22h10M8 6l2 8"/>',
  metal: '<path d="m12 2 8 8-8 12L4 10l8-8Zm0 0v20M4 10h16M8 6h8"/>',
  water: '<path d="M12 2c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12ZM4 16c3-3 5 3 8 0s5 3 8 0"/>',
  balance:
    '<path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm0 0a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/><circle cx="12" cy="7.5" r="1"/><circle cx="12" cy="16.5" r="1"/>',
};

export function icon(name: IconName): string {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}
