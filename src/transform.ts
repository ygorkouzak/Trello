import type { Card, Filter } from './types';
import { STAGES, STAGE_BY_KEY, NATURE_BLUES, ACTIVE_STAGES, IDLE_THRESHOLD_DAYS } from './theme';

export interface StageRow {
  label: string;
  color: string;
  count: number;
  pct: number;
}
export interface NatureRow {
  label: string;
  count: number;
  pct: number;
  color: string;
}
export interface WorkloadRow {
  name: string;
  active: number;
  done: number;
  total: number;
  activePct: number;
  donePct: number;
}
export interface AttentionRow {
  id: string;
  name: string;
  stageLabel: string;
  stageColor: string;
  members: string;
  progress: number;
  progressLabel: string;
  progressColor: string;
  idle: number;
  idleColor: string;
}
export interface Kpis {
  total: number;
  totalNote: string;
  completion: number;
  completionNote: string;
  blocked: number;
  blockedNote: string;
  dev: number;
  devNote: string;
  idle: number;
  idleNote: string;
}
export interface Maturity {
  pct: number;
  pendingPct: number;
  done: number;
  pending: number;
  note: string;
}

export interface Dashboard {
  kpis: Kpis;
  stageRows: StageRow[];
  natureRows: NatureRow[];
  workloadRows: WorkloadRow[];
  maturity: Maturity;
  attentionRows: AttentionRow[];
  memberOptions: string[];
  natureOptions: string[];
}

const NATURE_ORDER = [
  'Implementação',
  'Projeto de Melhoria',
  'Levantamento',
  'Solicitação Externa',
  'Reunião/Treinamento',
  'Atualização/Manutenção',
];

export function applyFilter(cards: Card[], f: Filter): Card[] {
  return cards.filter(
    (c) =>
      (f.stage === 'all' || c.stage === f.stage) &&
      (f.member === 'all' || c.members.includes(f.member)) &&
      (f.nature === 'all' || c.nature === f.nature),
  );
}

export function buildDashboard(cards: Card[], filter: Filter): Dashboard {
  const fcards = applyFilter(cards, filter);

  // ── KPIs ──────────────────────────────────────────────────────────────
  const total = fcards.length;
  const done = fcards.filter((c) => c.stage === 'concluido').length;
  const banco = fcards.filter((c) => c.stage === 'banco').length;
  const active = fcards.filter((c) => ACTIVE_STAGES.includes(c.stage)).length;
  const blocked = fcards.filter((c) => c.stage === 'aguardando').length;
  const dev = fcards.filter((c) => c.stage === 'desenvolvimento').length;
  const idleCards = fcards.filter(
    (c) => ACTIVE_STAGES.includes(c.stage) && c.idle >= IDLE_THRESHOLD_DAYS,
  );
  const considered = Math.max(total - banco, 1);
  const completion = Math.round((done / considered) * 100);

  const kpis: Kpis = {
    total,
    totalNote: `${active} ativas · ${done} concluídas`,
    completion,
    completionNote: `${done} de ${considered} entregues`,
    blocked,
    blockedNote: active
      ? `${Math.round((blocked / active) * 100)}% do trabalho ativo parado`
      : 'sem trabalho ativo',
    dev,
    devNote: active
      ? `${Math.round((dev / active) * 100)}% do trabalho ativo em curso`
      : 'sem trabalho ativo',
    idle: idleCards.length,
    idleNote: active
      ? `${Math.round((idleCards.length / active) * 100)}% das ativas · estagnação`
      : 'sem ativas',
  };

  // ── Distribuição por etapa (sempre as 5) ──────────────────────────────
  const stageRows: StageRow[] = STAGES.map((s) => {
    const count = fcards.filter((c) => c.stage === s.key).length;
    return { label: s.label, color: s.color, count, pct: total ? Math.round((count / total) * 100) : 0 };
  });

  // ── Natureza ──────────────────────────────────────────────────────────
  const natCount: Record<string, number> = {};
  fcards.forEach((c) => {
    if (c.nature) natCount[c.nature] = (natCount[c.nature] || 0) + 1;
  });
  const natMax = Math.max(1, ...Object.values(natCount));
  const natKeys = Object.keys(natCount).sort((a, b) => {
    const d = natCount[b] - natCount[a];
    if (d) return d;
    return NATURE_ORDER.indexOf(a) - NATURE_ORDER.indexOf(b);
  });
  const natureRows: NatureRow[] = natKeys.map((k, i) => ({
    label: k,
    count: natCount[k],
    pct: Math.round((natCount[k] / natMax) * 100),
    color: NATURE_BLUES[Math.min(i, NATURE_BLUES.length - 1)],
  }));

  // ── Carga por responsável ─────────────────────────────────────────────
  const wl: Record<string, { name: string; active: number; done: number; total: number }> = {};
  fcards.forEach((c) =>
    c.members.forEach((m) => {
      if (!wl[m]) wl[m] = { name: m, active: 0, done: 0, total: 0 };
      wl[m].total++;
      if (c.stage === 'concluido') wl[m].done++;
      else if (ACTIVE_STAGES.includes(c.stage)) wl[m].active++;
    }),
  );
  const wlMax = Math.max(1, ...Object.values(wl).map((w) => w.total));
  const workloadRows: WorkloadRow[] = Object.values(wl)
    .sort((a, b) => b.total - a.total)
    .slice(0, 7)
    .map((w) => ({
      name: w.name,
      active: w.active,
      done: w.done,
      total: w.total,
      activePct: Math.round((w.active / wlMax) * 100),
      donePct: Math.round((w.done / wlMax) * 100),
    }));

  // ── Maturidade (checklists) ───────────────────────────────────────────
  const matDone = fcards.reduce((s, c) => s + (c.done || 0), 0);
  const matTotal = fcards.reduce((s, c) => s + (c.total || 0), 0);
  const matPending = matTotal - matDone;
  const matPct = matTotal ? Math.round((matDone / matTotal) * 100) : 0;
  const withChecklist = fcards.filter((c) => (c.total || 0) > 0).length;
  const maturity: Maturity = {
    pct: matPct,
    pendingPct: 100 - matPct,
    done: matDone,
    pending: matPending,
    note: `${withChecklist} demandas usam checklists detalhados (${matTotal} subtarefas mapeadas), garantindo rastreabilidade do que falta entregar.`,
  };

  // ── Demandas que exigem atenção ───────────────────────────────────────
  const attentionRows: AttentionRow[] = idleCards
    .slice()
    .sort((a, b) => b.idle - a.idle)
    .map((c) => {
      const st = STAGE_BY_KEY[c.stage] || STAGES[1];
      const pr = c.total > 0 ? Math.round((c.done / c.total) * 100) : null;
      const prColor =
        pr === null ? '#C3D2E0' : pr >= 70 ? '#0A3D62' : pr >= 40 ? '#0079BF' : '#9AC6E0';
      return {
        id: c.id,
        name: c.name,
        stageLabel: st.label,
        stageColor: st.color,
        members: c.members.join(', ') || '—',
        progress: pr === null ? 0 : pr,
        progressLabel: pr === null ? '—' : pr + '%',
        progressColor: prColor,
        idle: c.idle,
        idleColor: c.idle >= 60 ? '#C9372C' : '#172B4D',
      };
    });

  // ── Opções de filtro (derivadas do dataset completo, sem filtro) ──────
  const memberOptions = Array.from(new Set(cards.flatMap((c) => c.members))).sort();
  const natureOptions = Array.from(
    new Set(cards.map((c) => c.nature).filter((n): n is string => Boolean(n))),
  );

  return {
    kpis,
    stageRows,
    natureRows,
    workloadRows,
    maturity,
    attentionRows,
    memberOptions,
    natureOptions,
  };
}
