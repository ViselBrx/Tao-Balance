export const TAO_ORDER = ['wood', 'fire', 'earth', 'metal', 'water'] as const;

export type TaoElement = (typeof TAO_ORDER)[number];

export type Relation = 'dominance' | 'antithesis' | 'resonance';

export interface TaoDefinition {
  id: TaoElement;
  symbol: string;
  relations: Record<Relation, TaoElement>;
}

export const TAO: Readonly<Record<TaoElement, TaoDefinition>> = {
  wood: {
    id: 'wood',
    symbol: '木',
    relations: {
      dominance: 'earth',
      antithesis: 'metal',
      resonance: 'water',
    },
  },
  fire: {
    id: 'fire',
    symbol: '火',
    relations: {
      dominance: 'metal',
      antithesis: 'water',
      resonance: 'wood',
    },
  },
  earth: {
    id: 'earth',
    symbol: '土',
    relations: {
      dominance: 'water',
      antithesis: 'wood',
      resonance: 'fire',
    },
  },
  metal: {
    id: 'metal',
    symbol: '金',
    relations: {
      dominance: 'wood',
      antithesis: 'fire',
      resonance: 'earth',
    },
  },
  water: {
    id: 'water',
    symbol: '水',
    relations: {
      dominance: 'fire',
      antithesis: 'earth',
      resonance: 'metal',
    },
  },
};

export function isTaoElement(value: unknown): value is TaoElement {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(TAO, value);
}
