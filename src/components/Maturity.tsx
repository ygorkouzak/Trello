import type { Maturity as MaturityData } from '../transform';

export function Maturity({ maturity }: { maturity: MaturityData }) {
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
          <path d="m3 17 2 2 4-4" />
          <path d="m3 7 2 2 4-4" />
          <path d="M13 6h8" />
          <path d="M13 12h8" />
          <path d="M13 18h8" />
        </svg>
        Maturidade
      </div>
      <div className="maturity">
        <div
          className="ring"
          style={{ background: `conic-gradient(#0079BF ${maturity.pct * 3.6}deg, #E5EDF3 0deg)` }}
        >
          <div className="ring__inner">{maturity.pct}%</div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div>
            <div className="row-line" style={{ fontSize: 10.5, marginBottom: 3 }}>
              <span className="muted">Itens entregues</span>
              <span className="strong">{maturity.done}</span>
            </div>
            <div className="bar" style={{ height: 6 }}>
              <div className="bar__fill" style={{ width: `${maturity.pct}%`, background: '#0079BF' }} />
            </div>
          </div>
          <div>
            <div className="row-line" style={{ fontSize: 10.5, marginBottom: 3 }}>
              <span className="muted">Itens pendentes</span>
              <span className="strong">{maturity.pending}</span>
            </div>
            <div className="bar" style={{ height: 6 }}>
              <div
                className="bar__fill"
                style={{ width: `${maturity.pendingPct}%`, background: '#9AC6E0' }}
              />
            </div>
          </div>
        </div>
      </div>
      <p className="note">{maturity.note}</p>
    </div>
  );
}
