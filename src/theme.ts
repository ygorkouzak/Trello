import type { StageKey } from './types';

export interface Stage {
  key: StageKey;
  label: string;
  color: string;
}

// As 5 etapas do fluxo, na ordem do board.
export const STAGES: Stage[] = [
  { key: 'banco', label: 'Banco de Ideias', color: '#C9DFEC' },
  { key: 'aguardando', label: 'Aguardando', color: '#9AC6E0' },
  { key: 'desenvolvimento', label: 'Em Desenvolvimento', color: '#4FA3D1' },
  { key: 'validacao', label: 'Validação', color: '#0079BF' },
  { key: 'concluido', label: 'Concluídos', color: '#0A3D62' },
];

export const STAGE_BY_KEY: Record<StageKey, Stage> = STAGES.reduce(
  (acc, s) => {
    acc[s.key] = s;
    return acc;
  },
  {} as Record<StageKey, Stage>,
);

// Paleta de azuis para o gráfico de natureza.
export const NATURE_BLUES = ['#0A3D62', '#0E5A8A', '#0079BF', '#4FA3D1', '#7FB6D9', '#A9CCE3'];

export const ACTIVE_STAGES: StageKey[] = ['aguardando', 'desenvolvimento', 'validacao'];

export const IDLE_THRESHOLD_DAYS = 30;
