import type { BoardResponse } from './types';

// Busca o snapshot do board no nosso backend (que por sua vez fala com o
// Trello usando o token guardado em variável de ambiente).
export async function fetchBoard(forceRefresh = false): Promise<BoardResponse> {
  const res = await fetch(`/api/board${forceRefresh ? '?refresh=1' : ''}`);
  if (!res.ok) {
    throw new Error(`Erro ao carregar o painel (${res.status})`);
  }
  return res.json();
}
