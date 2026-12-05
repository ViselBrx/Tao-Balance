import { TAO, TaoElement } from '../core/tao';
import en from './en';
import es from './es';
import pt from './pt-BR';
import { SidebarCopy } from './types';

export { SidebarCopy } from './types';

export const LANGUAGE_OPTIONS = ['auto', 'en', 'pt-BR', 'es'] as const;

export type Language = (typeof LANGUAGE_OPTIONS)[number];

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && LANGUAGE_OPTIONS.some((language) => language === value);
}

export function getSidebarCopy(language = 'auto', editorLanguage = 'en'): SidebarCopy {
  const locale = (language === 'auto' ? editorLanguage : language).toLowerCase();
  if (locale.startsWith('pt')) return pt;
  if (locale.startsWith('es')) return es;
  return en;
}

export function establishedMessage(copy: SidebarCopy, element: TaoElement): string {
  const relations = TAO[element].relations;
  return copy.elements[element].established
    .replace('{resonance}', copy.elements[relations.resonance].name)
    .replace('{antithesis}', copy.elements[relations.antithesis].name);
}
