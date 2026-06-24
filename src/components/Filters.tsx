import type { Filter, StageKey } from '../types';
import { STAGES } from '../theme';

interface Props {
  filter: Filter;
  memberOptions: string[];
  natureOptions: string[];
  onChange: (patch: Partial<Filter>) => void;
  onClear: () => void;
}

export function Filters({ filter, memberOptions, natureOptions, onChange, onClear }: Props) {
  const stageButtons: { key: StageKey | 'all'; label: string }[] = [
    { key: 'all', label: 'Todas' },
    ...STAGES.map((s) => ({ key: s.key, label: s.label })),
  ];

  return (
    <div className="filters">
      <div className="filters__label">
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="#0079BF"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
        Filtros
      </div>

      <div className="pills">
        {stageButtons.map((b) => (
          <button
            key={b.key}
            className={`pill${filter.stage === b.key ? ' pill--on' : ''}`}
            onClick={() => onChange({ stage: b.key })}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="filters__right">
        <select
          className="select"
          value={filter.member}
          onChange={(e) => onChange({ member: e.target.value })}
          aria-label="Filtrar por responsável"
        >
          <option value="all">Todos responsáveis</option>
          {memberOptions.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <select
          className="select"
          value={filter.nature}
          onChange={(e) => onChange({ nature: e.target.value })}
          aria-label="Filtrar por natureza"
        >
          <option value="all">Todas naturezas</option>
          {natureOptions.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>

        <button className="btn btn--ghost" onClick={onClear}>
          <svg
            viewBox="0 0 24 24"
            width="13"
            height="13"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
          Limpar
        </button>
      </div>
    </div>
  );
}
