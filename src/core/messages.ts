import { isLanguage, Language } from '../i18n';
import { isTaoElement, TaoElement } from './tao';
import { InsightRange, isPriority, isTaskId, isTaskTitle, TaskPriority } from './productivity';
import { CollectionName } from './collections';

export const TIMER_ACTIONS = ['start', 'pause', 'resume', 'reset', 'sync', 'saveDuration'] as const;

export type TimerAction = (typeof TIMER_ACTIONS)[number];

export type WebviewMessage =
  | { type: 'collectionPage'; group: CollectionName; page: number }
  | { type: 'taskSearch'; query: string }
  | { type: 'productivityReady' }
  | { type: 'insightsRange'; range: InsightRange }
  | { type: 'task'; action: 'create'; title: string; priority: TaskPriority }
  | { type: 'task'; action: 'edit' | 'delete'; id: string }
  | { type: 'task'; action: 'priority'; id: string; priority: TaskPriority }
  | { type: 'task'; action: 'complete'; id: string; completed: boolean }
  | { type: 'task'; action: 'select'; id: string | undefined }
  | {
      type: 'confirmAffinity';
      element: TaoElement;
    }
  | {
      type: 'viewCycle';
    }
  | {
      type: 'setLanguage';
      language: Language;
    }
  | {
      type: 'timer';
      action: TimerAction;
      minutes?: number;
    };

export function isDuration(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 240;
}

export function isWebviewMessage(value: unknown): value is WebviewMessage {
  if (!value || typeof value !== 'object') return false;
  const message = value as Record<string, unknown>;
  switch (message.type) {
    case 'collectionPage':
      return (
        ['pending', 'completed', 'days'].includes(message.group as string) &&
        typeof message.page === 'number' &&
        Number.isSafeInteger(message.page) &&
        message.page >= 0
      );
    case 'taskSearch':
      return typeof message.query === 'string' && message.query.length <= 200;
    case 'productivityReady':
      return true;
    case 'insightsRange':
      return message.range === 7 || message.range === 30;
    case 'task':
      switch (message.action) {
        case 'create':
          return isTaskTitle(message.title) && isPriority(message.priority);
        case 'edit':
        case 'delete':
          return isTaskId(message.id);
        case 'priority':
          return isTaskId(message.id) && isPriority(message.priority);
        case 'complete':
          return isTaskId(message.id) && typeof message.completed === 'boolean';
        case 'select':
          return message.id === undefined || isTaskId(message.id);
        default:
          return false;
      }
    case 'confirmAffinity':
      return isTaoElement(message.element);
    case 'viewCycle':
      return true;
    case 'setLanguage':
      return isLanguage(message.language);
    case 'timer':
      return (
        TIMER_ACTIONS.some((action) => action === message.action) &&
        ((message.action !== 'start' && message.action !== 'saveDuration') ||
          isDuration(message.minutes))
      );
    default:
      return false;
  }
}
