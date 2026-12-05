import { TaoElement } from '../core/tao';
import { ProductivityCopy } from './productivity';
import { WorkspaceCopy } from './workspace';

export interface ElementCopy {
  name: string;
  principle: string;
  traits: readonly string[];
  description: string;
  reflection: string;
  confirmation: string;
  established: string;
  release: string;
}

export interface SidebarCopy {
  workspace: WorkspaceCopy;
  productivity: ProductivityCopy;
  titles: {
    discovery: string;
    identity: string;
    affinity: string;
    dominance: string;
    antithesis: string;
    resonance: string;
  };
  languageLabel: string;
  autoLanguage: string;
  languagePicker: string;
  languageError: string;
  timer: {
    title: string;
    minutes: string;
    start: string;
    pause: string;
    resume: string;
    reset: string;
    save: string;
    saved: string;
    invalidDuration: string;
    saveError: string;
    durationHint: string;
    status: {
      idle: string;
      running: string;
      paused: string;
      completed: string;
    };
    messages: Record<
      TaoElement,
      {
        idle: string;
        running: string;
        paused: string;
        completed: string;
      }
    >;
  };
  language: string;
  eyebrow: string;
  intro: string;
  invitation: string;
  begin: string;
  steps: readonly [string, string, string];
  reflection: string;
  choice: string;
  choiceHint: string;
  noSelection: string;
  continue: string;
  back: string;
  explore: string;
  establish: string;
  cancel: string;
  confirmTitle: string;
  identityIntro: string;
  relations: {
    dominance: string;
    antithesis: string;
    resonance: string;
  };
  cycleHeading: string;
  cycleIntro: string;
  generation: string;
  dominance: string;
  diagramAlt: string;
  cycleAction: string;
  closing: Record<TaoElement | 'discovery', string>;
  note: string;
  companion: string;
  resetTitle: string;
  reset: string;
  resetDone: string;
  noAffinity: string;
  saveError: string;
  resetError: string;
  elements: Record<TaoElement, ElementCopy>;
}
