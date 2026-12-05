import { TAO, TAO_ORDER, TaoElement, Relation } from '../core/tao';
import { TimerSnapshot } from '../core/TaoTimer';
import { Language, SidebarCopy } from '../i18n';
import { cycleLegend, cycleTable, renderCycle } from './cycle';
import { escapeHtml as e } from './html';
import { icon } from './icons';
import { InsightRange, InsightsSummary, ProductivityState } from '../core/productivity';
import { renderInsights, renderSessionTask, renderTasks } from './productivity';
import { CollectionView, defaultCollections } from '../core/collections';

export interface RenderOptions {
  copy: SidebarCopy;
  stylesheet: string;
  script: string;
  cspSource: string;
  language: Language;
  affinity?: TaoElement;
  cycleOnly?: boolean;
  clearDraft?: boolean;
  timer: TimerSnapshot;
  defaultMinutes: number;
  productivity: ProductivityState;
  insights: InsightsSummary;
  insightsRange: InsightRange;
  collections?: CollectionView;
}

function languageSelector(copy: SidebarCopy, selected: Language): string {
  const languages: Array<[Language, string]> = [
    ['auto', copy.autoLanguage],
    ['en', 'English'],
    ['pt-BR', 'Português brasileiro'],
    ['es', 'Español'],
  ];
  return `
  <div class="language-control">
   <label for="language">${e(copy.languageLabel)}</label>
   <div class="language-select">
    <select id="language" data-language>
    ${languages
      .map(
        ([value, label]) => `
     <option value="${value}" ${value === selected ? 'selected' : ''}>${e(label)}</option>
    `,
      )
      .join('')}
    </select>
   </div>
  </div>
 `;
}

function traits(copy: SidebarCopy, element: TaoElement): string {
  return `
  <ul class="traits">
   ${copy.elements[element].traits.map((trait) => `<li>${e(trait)}</li>`).join('')}
  </ul>
 `;
}

function elementMark(element: TaoElement): string {
  return `
  <div class="identity-mark">
   ${icon(element)}
   <span aria-hidden="true">${TAO[element].symbol}</span>
  </div>
 `;
}

function footer(copy: SidebarCopy, affinity?: TaoElement): string {
  return `<footer>
    <p class="closing">${e(copy.closing[affinity ?? 'discovery'])}</p>
    <details>
      <summary>Hell’s Paradise · Jigokuraku</summary>
      <p>${e(copy.companion)}</p>
      <p>${e(copy.note)}</p>
    </details>
  </footer>`;
}

function discovery(copy: SidebarCopy): string {
  return `
  <nav class="steps" aria-label="${e(copy.titles.discovery)}">
   <ol>
    ${copy.steps
      .map(
        (step, index) => `
     <li data-step="${index}" ${index === 0 ? 'aria-current="step"' : ''}>${e(step)}</li>
    `,
      )
      .join('')}
   </ol>
  </nav>

  <section data-stage="0" aria-labelledby="knowledge-title">
   <h2 class="screen-title" id="knowledge-title" tabindex="-1">${e(copy.titles.discovery)}</h2>
   <p class="intro-text">${e(copy.intro)}</p>
   <figure class="diagram">${renderCycle(copy, undefined, 'discovery')}</figure>
   <p>${e(copy.invitation)}</p>
   <button class="primary" data-action="begin">${e(copy.begin)}</button>
  </section>

  <section data-stage="1" aria-labelledby="reflection-title" hidden>
   <h2 class="screen-title" id="reflection-title" tabindex="-1">${e(copy.steps[1])}</h2>
   <p>${e(copy.reflection)}</p>
   <fieldset class="elements">
    <legend class="sr-only">${e(copy.titles.affinity)}</legend>
    ${TAO_ORDER.map(
      (element) => `
     <label class="element-option" data-element="${element}">
      <input type="radio" name="affinity" value="${element}" aria-controls="element-${element}">
      <span class="element-mark">${icon(element)}</span>
      <span class="element-label">
       <strong>${e(copy.elements[element].name)}</strong>
       <span>${e(copy.elements[element].principle)}</span>
      </span>
      <span class="kanji" aria-hidden="true">${TAO[element].symbol}</span>
     </label>
    `,
    ).join('')}
   </fieldset>
   <p id="selection-hint">${e(copy.noSelection)}</p>
   <div id="element-details" aria-live="polite">
    ${TAO_ORDER.map(
      (element) => `
     <article id="element-${element}" class="element-detail" data-detail="${element}" data-element="${element}" hidden>
      ${traits(copy, element)}
      <p>${e(copy.elements[element].description)}</p>
      <blockquote>${e(copy.elements[element].reflection)}</blockquote>
     </article>
    `,
    ).join('')}
   </div>
   <div class="actions">
    <button class="primary" data-action="choose" disabled>${e(copy.continue)}</button>
    <button class="secondary" data-action="shore">${e(copy.back)}</button>
   </div>
  </section>

  <section data-stage="2" aria-labelledby="choice-title" hidden>
   <h2 class="screen-title" id="choice-title" tabindex="-1">${e(copy.choice)}</h2>
   <p>${e(copy.choiceHint)}</p>
   ${TAO_ORDER.map(
     (element) => `
    <article class="choice-summary" data-choice="${element}" data-element="${element}" hidden>
     ${elementMark(element)}
     <p class="eyebrow">${e(copy.titles.affinity)}</p>
     <h3>${e(copy.elements[element].name)}</h3>
     <p class="principle">${e(copy.elements[element].principle)}</p>
     <blockquote>${e(copy.elements[element].reflection)}</blockquote>
    </article>
   `,
   ).join('')}
   <p id="confirmation-error" role="alert" hidden></p>
   <div class="actions">
    <button class="primary" data-action="establish" disabled>${e(copy.establish)}</button>
    <button class="secondary" data-action="explore">${e(copy.explore)}</button>
   </div>
  </section>
 `;
}

function countdown(
  copy: SidebarCopy,
  affinity: TaoElement,
  timer: TimerSnapshot,
  defaultMinutes: number,
  productivity: ProductivityState,
): string {
  return `
  <section class="timer-section" data-timer data-status="${timer.status}"
   data-element="${affinity}" data-remaining-ms="${timer.remainingMs}"
   data-duration-ms="${timer.durationMs}" data-default-minutes="${defaultMinutes}"
   aria-labelledby="timer-title">
   <h2 id="timer-title" class="screen-title" tabindex="-1">${e(copy.workspace.timer)}</h2>
   <p class="panel-hint">${e(copy.workspace.timerHint)}</p>
   <div class="countdown" role="timer" aria-live="off" aria-label="${e(copy.timer.title)}">00:00</div>
   <progress class="timer-progress" max="1" value="0" aria-label="${e(copy.timer.title)}"></progress>
   <form class="timer-form">
    <label for="timer-minutes">${e(copy.timer.minutes)}</label>
    <input id="timer-minutes" type="number" min="1" max="240" step="1" required
     value="${defaultMinutes}" data-invalid="${e(copy.timer.invalidDuration)}" aria-describedby="duration-hint">
    <div class="session-task" data-session-task-container>${renderSessionTask(copy, productivity, timer)}</div>
    <div class="timer-actions">
     <button class="primary" type="submit" data-timer-action="start">${e(copy.timer.start)}</button>
     <button class="primary" type="button" data-timer-action="pause" hidden>${e(copy.timer.pause)}</button>
     <button class="primary" type="button" data-timer-action="resume" hidden>${e(copy.timer.resume)}</button>
     <button class="secondary" type="button" data-timer-action="reset">${e(copy.timer.reset)}</button>
    </div>
    <details class="timer-settings">
      <summary>${e(copy.workspace.moreOptions)}</summary>
      <p id="duration-hint" class="muted">${e(copy.timer.durationHint)}</p>
      <button class="secondary save-duration" type="button" data-timer-action="saveDuration">
        ${e(copy.timer.save.replace('{element}', copy.elements[affinity].name))}
      </button>
    </details>
   </form>
   <div class="timer-state" aria-live="polite">
    ${(['idle', 'running', 'paused', 'completed'] as const)
      .map(
        (status) => `<div data-timer-state="${status}" ${status !== timer.status ? 'hidden' : ''}>
        <p class="eyebrow">${e(copy.timer.status[status])}</p>
        <p>${e(copy.timer.messages[affinity][status])}</p>
      </div>`,
      )
      .join('')}
   </div>
   <p data-timer-notice role="status" hidden></p>
  </section>
 `;
}

function taoIdentity(copy: SidebarCopy, affinity: TaoElement): string {
  const element = copy.elements[affinity];
  const relations: Relation[] = ['dominance', 'antithesis', 'resonance'];
  return `
  <section aria-labelledby="identity-title">
   <p class="eyebrow">${e(copy.titles.identity)} · ${e(copy.titles.affinity)}</p>
   ${elementMark(affinity)}
   <h2 class="affinity-title" id="identity-title" tabindex="-1">${e(element.name)}</h2>
   <p class="principle">${e(element.principle)}</p>
   ${traits(copy, affinity)}
   <p>${e(element.description)}</p>
   <blockquote>${e(element.reflection)}</blockquote>
   <p class="muted">${e(copy.identityIntro)}</p>
  </section>

  <section class="cycle-section" aria-labelledby="cycle-title">
   <h2 id="cycle-title">${e(copy.cycleHeading)}</h2>
   <figure class="diagram">${renderCycle(copy, affinity)}</figure>
   ${cycleLegend(copy)}
   <dl class="relations">
    ${relations
      .map((relation) => {
        const other = TAO[affinity].relations[relation];
        const description = copy.relations[relation]
          .replace('{affinity}', element.name)
          .replace('{other}', copy.elements[other].name);
        return `
      <div class="relation" data-element="${other}">
       <dt>${e(copy.titles[relation])}</dt>
       <dd>
        <strong>${TAO[other].symbol} ${e(copy.elements[other].name)}</strong>
        <p>${e(description)}</p>
       </dd>
      </div>
     `;
      })
      .join('')}
   </dl>
   <button class="secondary" data-action="cycle">${e(copy.cycleAction)}</button>
  </section>
 `;
}

function workspace(
  copy: SidebarCopy,
  affinity: TaoElement,
  timer: TimerSnapshot,
  defaultMinutes: number,
  productivity: ProductivityState,
  insights: InsightsSummary,
  insightsRange: InsightRange,
  collections: CollectionView,
): string {
  const panes = ['timer', 'tasks', 'insights', 'tao'] as const;

  return `<div class="workspace">
    <div class="workspace-navigation">
      <div class="affinity-context">
        <span class="affinity-context-symbol" aria-hidden="true">${TAO[affinity].symbol}</span>
        <div><strong>${e(copy.elements[affinity].name)}</strong><span>${e(copy.elements[affinity].principle)}</span></div>
      </div>
      <div class="feature-navigation" role="tablist" aria-label="${e(copy.productivity.navigation)}">
        ${panes
          .map(
            (pane) => `<button type="button" role="tab" id="tab-${pane}" data-pane-tab="${pane}"
          aria-controls="pane-${pane}" aria-selected="${pane === 'timer'}" tabindex="${pane === 'timer' ? '0' : '-1'}">${e(copy.workspace[pane])}</button>`,
          )
          .join('')}
      </div>
      <button type="button" class="session-indicator" data-session-indicator data-navigate="timer" hidden>
        <span data-session-indicator-status data-running="${e(copy.workspace.sessionRunning)}" data-paused="${e(copy.workspace.sessionPaused)}"></span>
      </button>
    </div>
    <div id="pane-timer" role="tabpanel" data-pane="timer" aria-labelledby="tab-timer">
      ${countdown(copy, affinity, timer, defaultMinutes, productivity)}
    </div>
    <div id="pane-tasks" role="tabpanel" data-pane="tasks" aria-labelledby="tab-tasks" hidden>
      ${renderTasks(copy, affinity, productivity, collections)}
    </div>
    <div id="pane-insights" role="tabpanel" data-pane="insights" aria-labelledby="tab-insights" hidden>
      ${renderInsights(copy, affinity, insights, insightsRange, collections)}
    </div>
    <div id="pane-tao" role="tabpanel" data-pane="tao" aria-labelledby="tab-tao" hidden>
      ${taoIdentity(copy, affinity)}
      ${footer(copy, affinity)}
    </div>
  </div>`;
}

export function renderPage(options: RenderOptions): string {
  const {
    copy,
    language,
    stylesheet,
    script,
    cspSource,
    affinity,
    cycleOnly,
    clearDraft,
    timer,
    defaultMinutes,
    productivity,
    insights,
    insightsRange,
    collections = defaultCollections(),
  } = options;
  const content = cycleOnly
    ? `
   <section aria-labelledby="cycle-title">
    <h2 class="screen-title" id="cycle-title">${e(copy.cycleHeading)}</h2>
    <p>${e(copy.cycleIntro)}</p>
    <figure class="diagram">${renderCycle(copy, affinity)}</figure>
    ${cycleLegend(copy)}
    ${cycleTable(copy)}
   </section>
  `
    : affinity
      ? workspace(
          copy,
          affinity,
          timer,
          defaultMinutes,
          productivity,
          insights,
          insightsRange,
          collections,
        )
      : discovery(copy);
  return `
  <!DOCTYPE html>
  <html lang="${e(copy.language)}">
   <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${e(cspSource)}; style-src ${e(cspSource)}; script-src ${e(cspSource)}; base-uri 'none'; form-action 'none';">
    <link rel="stylesheet" href="${e(stylesheet)}">
    <script type="module" src="${e(script)}"></script>
    <title>Tao Balance</title>
   </head>
   <body${affinity ? ` data-element="${affinity}"` : ''}${clearDraft ? ' data-clear-draft' : ''}>
    <main class="sidebar${cycleOnly ? ' cycle-page' : ''}">
     <header class="brand">
      <h1>Tao Balance <span aria-hidden="true">· 五行</span></h1>
     </header>
     ${languageSelector(copy, language)}
     ${content}
     ${!affinity || cycleOnly ? footer(copy, affinity) : ''}
    </main>
   </body>
  </html>
 `;
}
