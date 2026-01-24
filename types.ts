
export interface GeneratedImage {
  originalUrl: string;
  generatedUrl: string;
  timestamp: number;
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export type GenerationMode = 'standard' | 'card' | 'poker_single' | 'sports' | 'sports_pro' | 'fifa' | 'poster' | 'ensemble' | 'comic' | 'tarot' | 'meowd';

export interface PokerCard {
  suit: 'Hearts' | 'Diamonds' | 'Clubs' | 'Spades';
  rank: string; // 2, 3... 10, J, Q, K, A
  id: string;
}

export interface GeneratedPokerCard extends PokerCard {
  imageUrl: string;
}