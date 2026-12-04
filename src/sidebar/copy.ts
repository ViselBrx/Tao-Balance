import * as vscode from 'vscode';

interface SidebarCopy {
  language: string;
  eyebrow: string;
  intro: string;
  diagramAlt: string;
  elementsHeading: string;
  elements: readonly string[];
  closing: string;
  diagramFile: string;
}

const copy: Record<'en' | 'pt-br' | 'es', SidebarCopy> = {
  en: {
    language: 'en',
    eyebrow: 'Five elements · Five paths · One choice',
    intro: 'Discover the five elements and the idea of balance.',
    diagramAlt: 'Tao diagram with five elements around a yin-yang symbol',
    elementsHeading: 'The five elements',
    elements: ['Wood', 'Fire', 'Earth', 'Metal', 'Water'],
    closing: 'Discover your nature. Find your balance.',
    diagramFile: 'taobalance.svg',
  },
  'pt-br': {
    language: 'pt-BR',
    eyebrow: 'Cinco elementos · Cinco caminhos · Uma escolha',
    intro: 'Conheça os cinco elementos e a ideia de equilíbrio.',
    diagramAlt: 'Diagrama Tao com cinco elementos ao redor de um símbolo yin-yang',
    elementsHeading: 'Os cinco elementos',
    elements: ['Madeira', 'Fogo', 'Terra', 'Metal', 'Água'],
    closing: 'Descubra sua natureza. Encontre seu equilíbrio.',
    diagramFile: 'taobalance.pt-br.svg',
  },
  es: {
    language: 'es',
    eyebrow: 'Cinco elementos · Cinco caminos · Una elección',
    intro: 'Conoce los cinco elementos y la idea del equilibrio.',
    diagramAlt: 'Diagrama Tao con cinco elementos alrededor de un símbolo yin-yang',
    elementsHeading: 'Los cinco elementos',
    elements: ['Madera', 'Fuego', 'Tierra', 'Metal', 'Agua'],
    closing: 'Descubre tu naturaleza. Encuentra tu equilibrio.',
    diagramFile: 'taobalance.es.svg',
  },
};

export function getSidebarCopy(): SidebarCopy {
  const locale = vscode.env.language.toLowerCase();
  if (locale.startsWith('pt')) return copy['pt-br'];
  if (locale.startsWith('es')) return copy.es;
  return copy.en;
}
