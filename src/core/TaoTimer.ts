import { TaoElement } from './tao';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';

export interface TimerSnapshot {
  element: TaoElement;
  status: TimerStatus;
  durationMs: number;
  remainingMs: number;
}

export const TIMER_DEFAULTS: Readonly<Record<TaoElement, number>> = {
  wood: 25,
  fire: 20,
  earth: 30,
  metal: 25,
  water: 20,
};

export class TaoTimer {
  private element: TaoElement = 'wood';
  private status: TimerStatus = 'idle';
  private durationMs = 25 * 60000;
  private remainingMs = this.durationMs;
  private deadline?: number;
  private timeout?: ReturnType<typeof setTimeout>;

  constructor(
    private readonly onChange: (snapshot: TimerSnapshot) => void,
    private readonly onComplete: (element: TaoElement) => void,
    private readonly now: () => number = Date.now,
  ) {}

  get snapshot(): TimerSnapshot {
    return {
      element: this.element,
      status: this.status,
      durationMs: this.durationMs,
      remainingMs:
        this.deadline === undefined ? this.remainingMs : Math.max(0, this.deadline - this.now()),
    };
  }

  select(element: TaoElement, minutes: number): void {
    this.element = element;
    this.reset(minutes);
  }

  start(minutes: number): void {
    if (this.status === 'running' || this.status === 'paused') return;
    this.durationMs = minutes * 60000;
    this.remainingMs = this.durationMs;
    this.run();
  }

  pause(): void {
    if (this.status !== 'running') return;
    this.remainingMs = this.snapshot.remainingMs;
    if (this.remainingMs === 0) {
      this.finish();
      return;
    }
    this.cancelTimeout();
    this.status = 'paused';
    this.onChange(this.snapshot);
  }

  resume(): void {
    if (this.status === 'paused') this.run();
  }

  reset(minutes: number): void {
    this.cancelTimeout();
    this.status = 'idle';
    this.durationMs = minutes * 60000;
    this.remainingMs = this.durationMs;
    this.onChange(this.snapshot);
  }

  private run(): void {
    this.status = 'running';
    this.deadline = this.now() + this.remainingMs;
    this.timeout = setTimeout(() => this.finish(), this.remainingMs);
    this.onChange(this.snapshot);
  }

  private finish(): void {
    this.cancelTimeout();
    this.status = 'completed';
    this.remainingMs = 0;
    this.onChange(this.snapshot);
    this.onComplete(this.element);
  }

  private cancelTimeout(): void {
    if (this.timeout !== undefined) clearTimeout(this.timeout);
    this.timeout = undefined;
    this.deadline = undefined;
  }

  dispose(): void {
    this.cancelTimeout();
  }
}
