import type { StageRow } from '../transform';

export function StageDistribution({ rows }: { rows: StageRow[] }) {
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
          <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
          <path d="M22 12A10 10 0 0 0 12 2v10z" />
        </svg>
        Etapa do fluxo
      </div>
      <div className="stack">
        {rows.map((row) => (
          <div key={row.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div className="row-line">
              <span className="muted">{row.label}</span>
              <span className="strong">
                {row.count} <span style={{ color: '#8C9CB0', fontWeight: 400 }}>· {row.pct}%</span>
              </span>
            </div>
            <div className="bar">
              <div className="bar__fill" style={{ width: `${row.pct}%`, background: row.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
