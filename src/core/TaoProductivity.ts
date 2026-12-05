import { randomUUID } from 'node:crypto';
import { ProductivityStorage } from '../storage/ProductivityStorage';
import {
  InsightDay,
  InsightRange,
  InsightsSummary,
  isPriority,
  isTaskTitle,
  localDay,
  ProductivityState,
  TaskPriority,
} from './productivity';
import { TimerSnapshot } from './TaoTimer';

export class TaoProductivity {
  private state: ProductivityState;
  private pending: Promise<void> = Promise.resolve();

  constructor(
    private readonly storage: ProductivityStorage,
    private readonly now = Date.now,
  ) {
    this.state = storage.read();
  }

  get snapshot(): ProductivityState {
    return structuredClone(this.state);
  }

  view(timer?: TimerSnapshot): ProductivityState {
    const state = this.snapshot;
    if (state.active && timer && timer.status !== 'idle') this.accumulate(state, timer, this.now());
    return state;
  }

  async recover(): Promise<void> {
    await this.update((state) => {
      if (!state.active) return false;
      this.day(state, state.active.updatedAt).interruptedSessions++;
      state.active = undefined;
      return true;
    });
  }

  async createTask(title: string, priority: TaskPriority): Promise<string> {
    if (!isTaskTitle(title) || !isPriority(priority)) throw new Error('Invalid task');
    const timestamp = this.now();
    const id = randomUUID();
    await this.update((state) => {
      state.tasks.push({
        id,
        title: title.trim(),
        priority,
        createdAt: timestamp,
        focusMs: 0,
      });
      return true;
    });
    return id;
  }

  async editTask(id: string, title: string, priority: TaskPriority): Promise<void> {
    if (!isTaskTitle(title) || !isPriority(priority)) throw new Error('Invalid task');
    await this.update((state) => {
      const task = state.tasks.find((task) => task.id === id);
      if (!task) return false;
      task.title = title.trim();
      task.priority = priority;
      return true;
    });
  }

  async completeTask(id: string, completed: boolean): Promise<void> {
    const timestamp = this.now();
    await this.update((state) => {
      const task = state.tasks.find((task) => task.id === id);
      if (!task || (task.completedAt !== undefined) === completed) return false;
      task.completedAt = completed ? timestamp : undefined;
      if (completed) {
        this.day(state, timestamp).completedTasks++;
        if (state.selectedTaskId === id) state.selectedTaskId = undefined;
      }
      return true;
    });
  }

  async deleteTask(id: string): Promise<void> {
    await this.update((state) => {
      if (!state.tasks.some((task) => task.id === id)) return false;
      state.tasks = state.tasks.filter((task) => task.id !== id);
      if (state.selectedTaskId === id) state.selectedTaskId = undefined;
      return true;
    });
  }

  async selectTask(id?: string): Promise<void> {
    await this.update((state) => {
      if (state.active) return false;
      if (id && !state.tasks.some((task) => task.id === id && task.completedAt === undefined))
        return false;
      if (state.selectedTaskId === id) return false;
      state.selectedTaskId = id;
      return true;
    });
  }

  async recordTimer(snapshot: TimerSnapshot): Promise<void> {
    const timestamp = this.now();
    await this.update((state) => {
      if (!state.active && snapshot.status === 'running') {
        const task = state.tasks.find((task) => task.id === state.selectedTaskId);
        state.active = {
          id: randomUUID(),
          element: snapshot.element,
          taskId: task?.id,
          taskTitle: task?.title,
          startedAt: timestamp,
          updatedAt: timestamp,
          plannedMs: snapshot.durationMs,
          focusMs: 0,
          status: 'running',
        };
      }

      const active = state.active;
      if (!active) return false;

      if (snapshot.status !== 'idle') this.accumulate(state, snapshot, timestamp);

      if (snapshot.status === 'completed' || snapshot.status === 'idle') {
        const day = this.day(state, timestamp);
        if (snapshot.status === 'completed') day.completedSessions++;
        else day.interruptedSessions++;
        state.active = undefined;
      } else {
        active.status = snapshot.status;
        active.updatedAt = timestamp;
      }
      return true;
    });
  }

  async interrupt(): Promise<void> {
    await this.recover();
  }

  insights(range: InsightRange, timer?: TimerSnapshot): InsightsSummary {
    const state = this.view(timer);

    const today = new Date(this.now());
    const days: InsightDay[] = [];
    for (let index = range - 1; index >= 0; index--) {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - index, 12);
      days.push({ ...this.day(state, date.getTime()) });
    }

    return {
      range,
      days,
      focusMs: days.reduce((sum, day) => sum + day.focusMs, 0),
      completedSessions: days.reduce((sum, day) => sum + day.completedSessions, 0),
      interruptedSessions: days.reduce((sum, day) => sum + day.interruptedSessions, 0),
      completedTasks: days.reduce((sum, day) => sum + day.completedTasks, 0),
      totalFocusMs: state.days.reduce((sum, day) => sum + day.focusMs, 0),
    };
  }

  private accumulate(state: ProductivityState, timer: TimerSnapshot, timestamp: number): void {
    const active = state.active;
    if (!active || timer.element !== active.element || timer.durationMs !== active.plannedMs)
      return;

    const focusMs = Math.min(
      active.plannedMs,
      Math.max(active.focusMs, timer.durationMs - timer.remainingMs),
    );
    const difference = focusMs - active.focusMs;
    let cursor = timestamp - difference;

    while (cursor < timestamp) {
      const date = new Date(cursor);
      const midnight = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1).getTime();
      const end = Math.min(midnight, timestamp);
      this.day(state, cursor).focusMs += end - cursor;
      cursor = end;
    }

    const task = state.tasks.find((task) => task.id === active.taskId);
    if (task) task.focusMs += difference;
    active.focusMs = focusMs;
    active.updatedAt = timestamp;
  }

  private day(state: ProductivityState, timestamp: number): InsightDay {
    const date = localDay(timestamp);
    let day = state.days.find((day) => day.date === date);
    if (!day) {
      day = { date, focusMs: 0, completedSessions: 0, interruptedSessions: 0, completedTasks: 0 };
      state.days.push(day);
    }
    return day;
  }

  private update(mutate: (state: ProductivityState) => boolean): Promise<void> {
    const operation = this.pending.then(async () => {
      const next = this.snapshot;
      if (!mutate(next)) return;
      await this.storage.write(next);
      this.state = next;
    });
    this.pending = operation.catch(() => {});
    return operation;
  }
}
