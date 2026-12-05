import { TaoElement } from './tao';

export const TASK_PRIORITIES = ['high', 'normal', 'low'] as const;
export type TaskPriority = (typeof TASK_PRIORITIES)[number];
export type InsightRange = 7 | 30;

export interface TaoTask {
  id: string;
  title: string;
  priority: TaskPriority;
  createdAt: number;
  completedAt?: number;
  focusMs: number;
}

export interface InsightDay {
  date: string;
  focusMs: number;
  completedSessions: number;
  interruptedSessions: number;
  completedTasks: number;
}

export interface FocusSession {
  id: string;
  element: TaoElement;
  taskId?: string;
  taskTitle?: string;
  startedAt: number;
  updatedAt: number;
  plannedMs: number;
  focusMs: number;
  status: 'running' | 'paused';
}

export interface ProductivityState {
  version: 1;
  tasks: TaoTask[];
  days: InsightDay[];
  selectedTaskId?: string;
  active?: FocusSession;
}

export interface InsightsSummary {
  range: InsightRange;
  days: InsightDay[];
  focusMs: number;
  completedSessions: number;
  interruptedSessions: number;
  completedTasks: number;
  totalFocusMs: number;
}

export function isPriority(value: unknown): value is TaskPriority {
  return typeof value === 'string' && TASK_PRIORITIES.some((priority) => priority === value);
}

export function isTaskTitle(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= 200;
}

export function isTaskId(value: unknown): value is string {
  return typeof value === 'string' && /^[a-zA-Z0-9-]{1,64}$/.test(value);
}

export function localDay(timestamp: number): string {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function emptyProductivity(): ProductivityState {
  return { version: 1, tasks: [], days: [] };
}
