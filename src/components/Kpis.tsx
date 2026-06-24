import type { Kpis as KpisData } from '../transform';

interface Props {
  kpis: KpisData;
}

export function Kpis({ kpis }: Props) {
  return (
    <div className="kpis">
      <div className="card kpi">
        <span className="kpi__bar" style={{ background: '#0A3D62' }} />
        <div className="kpi__head">
          <div className="kpi__value">{kpis.total}</div>
        </div>
        <div className="kpi__label">Demandas no board</div>
        <div className="kpi__note">{kpis.totalNote}</div>
      </div>

      <div className="card kpi">
        <span className="kpi__bar" style={{ background: '#0079BF' }} />
        <div className="kpi__head">
          <div className="kpi__value">
            {kpis.completion}
            <small>%</small>
          </div>
        </div>
        <div className="kpi__label">Taxa de conclusão</div>
        <div className="kpi__note">{kpis.completionNote}</div>
      </div>

      <div className="card kpi">
        <span className="kpi__bar" style={{ background: '#9AC6E0' }} />
        <div className="kpi__head">
          <div className="kpi__value">{kpis.blocked}</div>
        </div>
        <div className="kpi__label">Em espera (aguardando)</div>
        <div className="kpi__note">{kpis.blockedNote}</div>
      </div>

      <div className="card kpi">
        <span className="kpi__bar" style={{ background: '#4FA3D1' }} />
        <div className="kpi__head">
          <div className="kpi__value">{kpis.dev}</div>
        </div>
        <div className="kpi__label">Em desenvolvimento</div>
        <div className="kpi__note">{kpis.devNote}</div>
      </div>

      <div className="card kpi">
        <span className="kpi__bar" style={{ background: '#C9372C' }} />
        <div className="kpi__head">
          <div className="kpi__value" style={{ color: '#C9372C' }}>
            {kpis.idle}
          </div>
        </div>
        <div className="kpi__label">Ativas paradas +30 dias</div>
        <div className="kpi__note kpi__note--danger">{kpis.idleNote}</div>
      </div>
    </div>
  );
}
