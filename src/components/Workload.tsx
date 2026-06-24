import type { WorkloadRow } from '../transform';

export function Workload({ rows }: { rows: WorkloadRow[] }) {
  return (
    <div className="card">
      <div className="section-title">
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="#0079BF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
        Carga por responsável
      </div>
      <div className="stack" style={{ gap: 7 }}>
        {rows.length === 0 && <div className="empty">Sem responsáveis</div>}
        {rows.map((row) => (
          <div key={row.name} className="lbar">
            <span className="lbar__label" style={{ width: 48, flex: '0 0 48px' }}>
              {row.name}
            </span>
            <div className="split-bar">
              <div style={{ height: '100%', width: `${row.activePct}%`, background: '#0A3D62' }} />
              <div style={{ height: '100%', width: `${row.donePct}%`, background: '#9AC6E0' }} />
            </div>
            <span className="lbar__num" style={{ width: 40 }}>
              {row.active}
              <span style={{ color: '#8C9CB0', fontWeight: 400 }}>/{row.total}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="legend">
        <span>
          <i style={{ background: '#0A3D62' }} />
          Em andamento
        </span>
        <span>
          <i style={{ background: '#9AC6E0' }} />
          Concluídas
        </span>
      </div>
    </div>
  );
}
