export type Occasion = 'engagement' | 'gift' | 'self' | 'anniversary' | 'wedding';
export type Style = 'classic' | 'modern' | 'vintage' | 'minimalist' | 'bold';
export type Metal = 'yellow-gold' | 'rose-gold' | 'white-gold' | 'platinum' | 'silver';
export type Budget = 'under-1k' | '1k-3k' | '3k-5k' | '5k-10k' | 'over-10k';
export type Gemstone = 'diamond' | 'sapphire' | 'ruby' | 'emerald' | 'pearl' | 'no-preference';
export type Timeline = 'asap' | '1-month' | '3-months' | '6-months' | 'no-rush';

export interface QuizAnswers {
  occasion?: Occasion;
  style?: Style;
  metal?: Metal;
  budget?: Budget;
  gemstone?: Gemstone;
  timeline?: Timeline;
}

export interface QuizQuestion {
  id: keyof QuizAnswers;
  title: string;
  subtitle: string;
  options: {
    value: string;
    label: string;
    description?: string;
    icon?: string;
  }[];
  skippable?: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  metal: string;
  style: string;
  gemstone: string;
  matchReason: string;
  matchScore: number;
}
