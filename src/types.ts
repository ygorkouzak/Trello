export type StageKey =
  | 'banco'
  | 'aguardando'
  | 'desenvolvimento'
  | 'validacao'
  | 'concluido';

export interface Card {
  id: string;
  name: string;
  stage: StageKey;
  members: string[];
  nature: string | null;
  done: number;
  total: number;
  idle: number;
}

export type Source = 'trello' | 'demo' | 'pending';

export interface BoardResponse {
  cards: Card[];
  source: Source;
  lastUpdated: number | null;
  error: string | null;
  boardName: string;
  hasCredentials: boolean;
}

export interface Filter {
  stage: StageKey | 'all';
  member: string;
  nature: string;
}
