import { isTaoElement, TaoElement } from '../core/tao';

export const AFFINITY_KEY = 'taoBalance.selectedTao';

interface LocalState {
  get<T>(key: string): T | undefined;
  update(key: string, value: unknown): Thenable<void>;
}

export class TaoStorage {
  constructor(private readonly state: LocalState) {}

  get affinity(): TaoElement | undefined {
    const value = this.state.get<unknown>(AFFINITY_KEY);
    return isTaoElement(value) ? value : undefined;
  }

  async establish(element: TaoElement): Promise<void> {
    await this.state.update(AFFINITY_KEY, element);
  }

  async reset(): Promise<void> {
    await this.state.update(AFFINITY_KEY, undefined);
  }
}
