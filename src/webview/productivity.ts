import {
  InsightRange,
  InsightsSummary,
  ProductivityState,
  TaoTask,
  TASK_PRIORITIES,
} from '../core/productivity';
import { TaoElement } from '../core/tao';
import { TimerSnapshot } from '../core/TaoTimer';
import { SidebarCopy } from '../i18n';
import { elementalBar, elementalProgress } from './elementalProgress';
import { escapeHtml as e } from './html';
import {
  CollectionView,
  DAY_PAGE_SIZE,
  defaultCollections,
  pageOf,
  taskCollections,
  TASK_PAGE_SIZE,
} from '../core/collections';
import { pagination } from './pagination';

export function formatFocus(milliseconds: number, copy: SidebarCopy): string {
  const seconds = Math.floor(milliseconds / 1000);
  if (seconds < 60) return `${seconds} s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} ${copy.productivity.minutes}`;
  return `${Math.floor(minutes / 60)} ${copy.productivity.hours} ${minutes % 60} ${copy.productivity.minutes}`;
}

function priorityOptions(copy: SidebarCopy, priority = 'normal'): string {
  return TASK_PRIORITIES.map(
    (value) =>
      `<option value="${value}" ${priority === value ? 'selected' : ''}>${e(copy.productivity.priorities[value])}</option>`,
  ).join('');
}

export function renderSessionTask(
  copy: SidebarCopy,
  state: ProductivityState,
  timer: TimerSnapshot,
): string {
  const active = timer.status === 'running' || timer.status === 'paused';
  const selected = active ? state.active?.taskId : state.selectedTaskId;
  const tasks = state.tasks.filter(
    (task) => task.completedAt === undefined || task.id === selected,
  );
  if (active && selected && !tasks.some((task) => task.id === selected)) {
    tasks.push({
      id: selected,
      title: state.active?.taskTitle ?? copy.productivity.noTask,
      priority: 'normal',
      createdAt: 0,
      focusMs: 0,
    });
  }

  return `<label for="session-task">${e(copy.productivity.sessionTask)}</label>
    <select id="session-task" data-session-task ${active ? 'disabled' : ''}>
      <option value="">${e(copy.productivity.noTask)}</option>
      ${tasks.map((task) => `<option value="${task.id}" ${task.id === selected ? 'selected' : ''}>${e(task.title)}</option>`).join('')}
    </select>
    ${active ? `<p class="muted session-task-hint">${e(copy.productivity.taskLocked)}</p>` : ''}`;
}

function taskRow(copy: SidebarCopy, task: TaoTask): string {
  const c = copy.productivity;
  const completed = task.completedAt !== undefined;
  const action = (completed ? c.reopenTask : c.completeTask).replace('{title}', task.title);

  return `<li class="tao-task ${completed ? 'is-completed' : ''}" data-task-id="${task.id}">
    <div class="task-heading">
      <input type="checkbox" id="task-${task.id}" data-task-complete="${task.id}" ${completed ? 'checked' : ''} aria-label="${e(action)}">
      <label for="task-${task.id}" class="task-title" title="${e(task.title)}">${e(task.title)}</label>
    </div>
    <div class="task-meta"><span class="task-priority" data-priority="${task.priority}">${e(c.priorities[task.priority])}</span><span data-task-focus="${task.id}">${e(formatFocus(task.focusMs, copy))}</span></div>
    <div class="task-toolbar">
      ${!completed ? `<button type="button" class="task-focus-action" data-task-timer="${task.id}">${e(copy.workspace.focusTask)}</button>` : ''}
    <details class="task-options" data-task-options="${task.id}">
      <summary>${e(c.options)}</summary>
      <div class="task-edit-controls">
        <label class="sr-only" for="priority-${task.id}">${e(c.priority)} · ${e(task.title)}</label>
        <select id="priority-${task.id}" data-task-priority="${task.id}">${priorityOptions(copy, task.priority)}</select>
        <button type="button" class="task-action" data-task-edit="${task.id}">${e(c.edit)}</button>
        <button type="button" class="task-action" data-task-delete="${task.id}">${e(c.remove)}</button>
      </div>
    </details>
    </div>
  </li>`;
}

export function renderTaskList(
  copy: SidebarCopy,
  affinity: TaoElement,
  state: ProductivityState,
  view: CollectionView = defaultCollections(),
): string {
  const c = copy.productivity;
  const { pending, completed } = taskCollections(state, view.query);
  const pendingPage = pageOf(pending, view.pending, TASK_PAGE_SIZE);
  const completedPage = pageOf(completed, view.completed, TASK_PAGE_SIZE);
  const done = state.tasks.filter((task) => task.completedAt !== undefined).length;
  const label = c.progress
    .replace('{done}', String(done))
    .replace('{total}', String(state.tasks.length));

  return `<div class="tasks-progress">
      <p>${e(label)}</p>
      ${elementalProgress(affinity, state.tasks.length ? done / state.tasks.length : 0, `${label} · ${c.nature[affinity].progress}`)}
    </div>
    <h3 class="list-heading">${e(c.pending)} <span>${pending.length}</span></h3>
    ${pagination(copy, 'pending', pendingPage, c.pending)}
    ${pending.length ? `<ul class="task-list" data-task-group="pending">${pendingPage.items.map((task) => taskRow(copy, task)).join('')}</ul>` : `<p class="tasks-empty">${e(view.query.trim() ? copy.workspace.noResults : c.nature[affinity].empty)}</p>`}
    ${completed.length ? `<details class="completed-tasks" data-completed-tasks><summary>${e(c.completed)} · ${completed.length}</summary>${pagination(copy, 'completed', completedPage, c.completed)}<ul class="task-list" data-task-group="completed">${completedPage.items.map((task) => taskRow(copy, task)).join('')}</ul></details>` : ''}`;
}

export function renderTasks(
  copy: SidebarCopy,
  affinity: TaoElement,
  state: ProductivityState,
  view: CollectionView = defaultCollections(),
): string {
  const c = copy.productivity;
  return `<section class="productivity-section" id="tao-tasks" aria-labelledby="tasks-title">
    <h2 id="tasks-title" class="screen-title" tabindex="-1">${e(copy.workspace.tasks)}</h2>
    <details class="task-composer" data-task-composer ${state.tasks.length === 0 ? 'open' : ''}>
    <summary>${e(c.newTask)}</summary>
    <form data-task-form>
      <label for="new-task">${e(c.title)}</label>
      <input type="text" id="new-task" data-new-task maxlength="200" required placeholder="${e(c.placeholder)}" autocomplete="off" data-invalid="${e(c.invalidTitle)}">
      <div class="task-create-controls">
        <label class="sr-only" for="new-priority">${e(c.priority)}</label>
        <select id="new-priority" data-new-priority>${priorityOptions(copy)}</select>
        <button type="submit" class="primary">${e(c.add)}</button>
      </div>
    </form>
    </details>
    <div class="task-search" data-task-search-control ${state.tasks.length <= TASK_PAGE_SIZE && !view.query ? 'hidden' : ''}>
      <label for="task-search" class="sr-only">${e(copy.workspace.searchTasks)}</label>
      <input id="task-search" type="search" data-task-search maxlength="200" value="${e(view.query)}" placeholder="${e(copy.workspace.searchTasks)}" autocomplete="off">
    </div>
    <p data-task-notice role="status" hidden></p>
    <div data-tasks-list>${renderTaskList(copy, affinity, state, view)}</div>
  </section>`;
}

export function renderInsightsContent(
  copy: SidebarCopy,
  affinity: TaoElement,
  insights: InsightsSummary,
  view: CollectionView = defaultCollections(),
): string {
  const c = copy.productivity;
  const max = Math.max(1, ...insights.days.map((day) => day.focusMs));
  const step = 296 / insights.days.length;
  const width = Math.min(22, step * 0.55);
  const dateFormat = new Intl.DateTimeFormat(copy.language, { day: '2-digit', month: '2-digit' });
  const dayLabel = (date: string) => dateFormat.format(new Date(`${date}T12:00:00`));
  const daysPage = pageOf([...insights.days].reverse(), view.days, DAY_PAGE_SIZE);
  const chart = insights.days
    .map((day, index) => {
      const x = 12 + index * step + (step - width) / 2;
      const height = day.focusMs ? Math.max(8, (day.focusMs / max) * 92) : 0;
      return `<g><title>${dayLabel(day.date)} · ${e(formatFocus(day.focusMs, copy))}</title>${elementalBar(affinity, x, 110, width, height)}${insights.range === 7 || index % 5 === 0 || index === 29 ? `<text x="${x + width / 2}" y="130" text-anchor="middle">${dayLabel(day.date)}</text>` : ''}</g>`;
    })
    .join('');

  return `<dl class="insight-metrics">
      <div><dt>${e(c.focusTime)}</dt><dd>${e(formatFocus(insights.focusMs, copy))}</dd></div>
      <div><dt>${e(c.completedSessions)}</dt><dd>${insights.completedSessions}</dd></div>
      <div><dt>${e(c.taskCompletions)}</dt><dd>${insights.completedTasks}</dd></div>
      <div><dt>${e(c.interruptedSessions)}</dt><dd>${insights.interruptedSessions}</dd></div>
    </dl>
    <figure class="insights-figure"><figcaption>${e(c.chart)}</figcaption><svg class="insights-chart" viewBox="0 0 320 140" role="img" aria-label="${e(c.chart)}"><path class="chart-baseline" d="M10 111H310"/>${chart}</svg></figure>
    <details class="insight-values"><summary>${e(c.values)}</summary>${pagination(copy, 'days', daysPage, c.values)}<div class="table-scroll"><table><thead><tr><th scope="col">${e(c.day)}</th><th scope="col">${e(c.time)}</th></tr></thead><tbody>${daysPage.items.map((day) => `<tr><th scope="row">${dayLabel(day.date)}</th><td>${e(formatFocus(day.focusMs, copy))}</td></tr>`).join('')}</tbody></table></div></details>
    <p class="all-time">${e(c.allTime)} · <strong>${e(formatFocus(insights.totalFocusMs, copy))}</strong></p>
    <details class="insight-explanation"><summary>${e(copy.workspace.details)}</summary>
      <blockquote>${e(c.nature[affinity].reflection)}</blockquote>
      <p class="insights-note">${e(c.measurement)}</p>
    </details>`;
}

export function renderInsights(
  copy: SidebarCopy,
  affinity: TaoElement,
  insights: InsightsSummary,
  range: InsightRange,
  view: CollectionView = defaultCollections(),
): string {
  const c = copy.productivity;
  return `<section class="productivity-section" id="tao-insights" aria-labelledby="insights-title">
    <h2 id="insights-title" class="screen-title" tabindex="-1">${e(copy.workspace.insights)}</h2>
    <p class="panel-hint">${e(copy.workspace.insightsHint)}</p>
    <label class="sr-only" for="insights-range">${e(c.period)}</label>
    <select id="insights-range" data-insights-range><option value="7" ${range === 7 ? 'selected' : ''}>${e(c.sevenDays)}</option><option value="30" ${range === 30 ? 'selected' : ''}>${e(c.thirtyDays)}</option></select>
    <div data-insights-content>${renderInsightsContent(copy, affinity, insights, view)}</div>
  </section>`;
}
