import { isTaoElement } from '../core/tao';
import {
  emptyProductivity,
  FocusSession,
  InsightDay,
  isPriority,
  isTaskId,
  isTaskTitle,
  ProductivityState,
  TaoTask,
} from '../core/productivity';

export const PRODUCTIVITY_KEY = 'taoBalance.productivity';

interface LocalState {
  get<T>(key: string): T | undefined;
  update(key: string, value: unknown): Thenable<void>;
}

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function positive(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function validTask(value: unknown): value is TaoTask {
  return (
    record(value) &&
    isTaskId(value.id) &&
    isTaskTitle(value.title) &&
    isPriority(value.priority) &&
    positive(value.createdAt) &&
    positive(value.focusMs) &&
    (value.completedAt === undefined || positive(value.completedAt))
  );
}

function validDay(value: unknown): value is InsightDay {
  return (
    record(value) &&
    typeof value.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
    new Date(`${value.date}T12:00:00`).toString() !== 'Invalid Date' &&
    positive(value.focusMs) &&
    [value.completedSessions, value.interruptedSessions, value.completedTasks].every(
      (count) => positive(count) && Number.isSafeInteger(count),
    )
  );
}

function validSession(value: unknown): value is FocusSession {
  return (
    record(value) &&
    isTaskId(value.id) &&
    isTaoElement(value.element) &&
    positive(value.startedAt) &&
    positive(value.updatedAt) &&
    positive(value.plannedMs) &&
    value.plannedMs >= 60000 &&
    value.plannedMs <= 14400000 &&
    positive(value.focusMs) &&
    value.focusMs <= value.plannedMs &&
    (value.status === 'running' || value.status === 'paused') &&
    (value.taskId === undefined || isTaskId(value.taskId)) &&
    (value.taskTitle === undefined || isTaskTitle(value.taskTitle))
  );
}

export class ProductivityStorage {
  constructor(private readonly state: LocalState) {}

  read(): ProductivityState {
    const value = this.state.get<unknown>(PRODUCTIVITY_KEY);
    if (!record(value) || value.version !== 1) return emptyProductivity();

    const tasks = Array.isArray(value.tasks) ? value.tasks.filter(validTask) : [];
    const days = Array.isArray(value.days) ? value.days.filter(validDay) : [];
    const uniqueTasks = [...new Map(tasks.map((task) => [task.id, task])).values()];
    const uniqueDays = [...new Map(days.map((day) => [day.date, day])).values()];

    return {
      version: 1,
      tasks: uniqueTasks,
      days: uniqueDays,
      selectedTaskId: uniqueTasks.some(
        (task) => task.id === value.selectedTaskId && task.completedAt === undefined,
      )
        ? (value.selectedTaskId as string)
        : undefined,
      active: validSession(value.active) ? value.active : undefined,
    };
  }

  async write(value: ProductivityState): Promise<void> {
    await this.state.update(PRODUCTIVITY_KEY, value);
  }
}
