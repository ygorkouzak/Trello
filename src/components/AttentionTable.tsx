import type { AttentionRow } from '../transform';

export function AttentionTable({ rows }: { rows: AttentionRow[] }) {
  return (
    <div className="card attention">
      <div className="section-title" style={{ marginBottom: 7 }}>
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="#C9372C"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
        Demandas que exigem atenção
        <span style={{ color: '#8C9CB0', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>
          ativas, paradas há +30 dias · {rows.length}
        </span>
      </div>

      {rows.length === 0 ? (
        <div className="empty">Nenhuma demanda ativa parada há mais de 30 dias. 🎉</div>
      ) : (
        <div className="attention__scroll">
          <table>
            <thead>
              <tr>
                <th>Demanda</th>
                <th style={{ width: 140 }}>Etapa</th>
                <th style={{ width: 160 }}>Responsável</th>
                <th style={{ width: 130 }}>Progresso</th>
                <th style={{ width: 80, textAlign: 'right' }}>Parada há</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className="td-name">{row.name}</td>
                  <td>
                    <span className="stage-tag">
                      <i style={{ background: row.stageColor }} />
                      {row.stageLabel}
                    </span>
                  </td>
                  <td className="td-members">{row.members}</td>
                  <td>
                    <div className="progress">
                      <div className="bar">
                        <div
                          className="bar__fill"
                          style={{ width: `${row.progress}%`, background: row.progressColor }}
                        />
                      </div>
                      <span className="progress__num">{row.progressLabel}</span>
                    </div>
                  </td>
                  <td className="td-idle" style={{ color: row.idleColor }}>
                    {row.idle}d
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
