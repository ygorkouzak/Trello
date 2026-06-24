import { useCallback, useEffect, useMemo, useState } from 'react';
import type { BoardResponse, Filter } from './types';
import { fetchBoard } from './api';
import { buildDashboard } from './transform';
import { Header } from './components/Header';
import { Filters } from './components/Filters';
import { Kpis } from './components/Kpis';
import { StageDistribution } from './components/StageDistribution';
import { NatureBreakdown } from './components/NatureBreakdown';
import { Workload } from './components/Workload';
import { Maturity } from './components/Maturity';
import { AttentionTable } from './components/AttentionTable';

const POLL_MS = 30000;
const EMPTY_FILTER: Filter = { stage: 'all', member: 'all', nature: 'all' };

function formatTime(ts: number | null): string {
  if (!ts) return '—';
  return new Date(ts).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

export default function App() {
  const [data, setData] = useState<BoardResponse | null>(null);
  const [filter, setFilter] = useState<Filter>(EMPTY_FILTER);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const load = useCallback(async (force: boolean) => {
    if (force) setRefreshing(true);
    try {
      const res = await fetchBoard(force);
      setData(res);
      setLoadError(null);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Falha ao carregar');
    } finally {
      if (force) setRefreshing(false);
    }
  }, []);

  // Carga inicial + polling automático (pega o snapshot mais novo do servidor).
  useEffect(() => {
    load(false);
    const timer = setInterval(() => load(false), POLL_MS);
    return () => clearInterval(timer);
  }, [load]);

  const patchFilter = (patch: Partial<Filter>) => setFilter((f) => ({ ...f, ...patch }));
  const clearFilter = () => setFilter(EMPTY_FILTER);

  const dashboard = useMemo(
    () => (data ? buildDashboard(data.cards, filter) : null),
    [data, filter],
  );

  if (!data || !dashboard) {
    return (
      <div className="app">
        <div className="empty" style={{ paddingTop: 80 }}>
          {loadError ? `Erro: ${loadError}` : 'Carregando painel…'}
        </div>
      </div>
    );
  }

  const filterActive =
    filter.stage !== 'all' || filter.member !== 'all' || filter.nature !== 'all';

  return (
    <div className="app">
      <Header
        source={data.source}
        lastUpdatedLabel={formatTime(data.lastUpdated)}
        refreshing={refreshing}
        onRefresh={() => load(true)}
      />

      {data.error && data.source !== 'trello' && (
        <div className="banner">
          Não foi possível conectar ao Trello ({data.error}). Mostrando dados de demonstração.
        </div>
      )}

      <Filters
        filter={filter}
        memberOptions={dashboard.memberOptions}
        natureOptions={dashboard.natureOptions}
        onChange={patchFilter}
        onClear={clearFilter}
      />

      <Kpis kpis={dashboard.kpis} />

      <div className="grid">
        <StageDistribution rows={dashboard.stageRows} />
        <NatureBreakdown rows={dashboard.natureRows} />
        <Workload rows={dashboard.workloadRows} />
        <Maturity maturity={dashboard.maturity} />
      </div>

      <AttentionTable rows={dashboard.attentionRows} />

      <div className="footer">
        Painel gerado automaticamente a partir do board do Trello · MAAS — Central de Inteligência
        {filterActive ? ' · filtro ativo' : ''}
      </div>
    </div>
  );
}
