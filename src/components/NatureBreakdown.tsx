import type { NatureRow } from '../transform';

export function NatureBreakdown({ rows }: { rows: NatureRow[] }) {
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
          <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
          <circle cx="7.5" cy="7.5" r=".5" fill="#0079BF" />
        </svg>
        Natureza
      </div>
      <div className="stack" style={{ gap: 8 }}>
        {rows.length === 0 && <div className="empty">Sem natureza atribuída</div>}
        {rows.map((row) => (
          <div key={row.label} className="lbar">
            <span className="lbar__label" style={{ width: 96, flex: '0 0 96px' }}>
              {row.label}
            </span>
            <div className="bar" style={{ flex: 1 }}>
              <div className="bar__fill" style={{ width: `${row.pct}%`, background: row.color }} />
            </div>
            <span className="lbar__num" style={{ width: 16 }}>
              {row.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
