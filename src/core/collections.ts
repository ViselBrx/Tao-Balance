import { ProductivityState, TaoTask, TASK_PRIORITIES } from './productivity';

export type CollectionName = 'pending' | 'completed' | 'days';

export interface CollectionView {
  pending: number;
  completed: number;
  days: number;
  query: string;
}

export const TASK_PAGE_SIZE = 3;
export const DAY_PAGE_SIZE = 5;

export function defaultCollections(): CollectionView {
  return { pending: 0, completed: 0, days: 0, query: '' };
}

function searchable(value: string): string {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export function taskCollections(
  state: ProductivityState,
  query: string,
): { pending: TaoTask[]; completed: TaoTask[] } {
  const search = searchable(query.trim());
  const tasks = state.tasks.filter((task) => !search || searchable(task.title).includes(search));
  return {
    pending: tasks
      .filter((task) => task.completedAt === undefined)
      .sort(
        (a, b) =>
          TASK_PRIORITIES.indexOf(a.priority) - TASK_PRIORITIES.indexOf(b.priority) ||
          a.createdAt - b.createdAt,
      ),
    completed: tasks
      .filter((task) => task.completedAt !== undefined)
      .sort((a, b) => b.completedAt! - a.completedAt!),
  };
}

export function pageOf<T>(items: readonly T[], requested: number, size: number) {
  const last = Math.max(0, Math.ceil(items.length / size) - 1);
  const index = Math.min(last, Math.max(0, Number.isSafeInteger(requested) ? requested : 0));
  const start = index * size;
  return { index, last, total: items.length, start, items: items.slice(start, start + size) };
}

export function normalizeCollections(
  view: CollectionView,
  state: ProductivityState,
  dayCount: number,
): CollectionView {
  const tasks = taskCollections(state, view.query);
  return {
    ...view,
    pending: pageOf(tasks.pending, view.pending, TASK_PAGE_SIZE).index,
    completed: pageOf(tasks.completed, view.completed, TASK_PAGE_SIZE).index,
    days: Math.min(Math.max(0, Math.ceil(dayCount / DAY_PAGE_SIZE) - 1), Math.max(0, view.days)),
  };
}
