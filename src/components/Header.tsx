import type { Source } from '../types';

interface Props {
  source: Source;
  lastUpdatedLabel: string;
  refreshing: boolean;
  onRefresh: () => void;
}

export function Header({ source, lastUpdatedLabel, refreshing, onRefresh }: Props) {
  const isLive = source === 'trello';
  const dotColor = isLive ? '#57B179' : '#E8B341';
  const sourceLabel = isLive ? 'Trello ao vivo' : source === 'pending' ? 'Carregando…' : 'Dados demo';

  return (
    <header className="header">
      <svg className="header__logo" viewBox="0 0 1080 720" aria-label="MAAS">
        <path
          fill="#183B48"
          d="M0 200a200 200 0 0 1 200-200 200 200 0 0 1 92 22l-58 80a98 98 0 0 0-34-6 98 98 0 0 0-98 98v526H0z"
        />
        <path
          fill="#183B48"
          d="M292 200a200 200 0 0 1 200-200 200 200 0 0 1 200 200v320H586V200a94 94 0 0 0-94-94 94 94 0 0 0-94 94v520H292z"
        />
        <circle fill="#57B179" cx="975" cy="615" r="105" />
      </svg>

      <div className="header__titles">
        <div className="header__title">Central de Inteligência</div>
        <div className="header__subtitle">Painel de Gestão · Board Trello</div>
      </div>

      <div className="header__right">
        <div className="status">
          <span className="status__dot" style={{ background: dotColor }} />
          <span className="status__text">{sourceLabel}</span>
          <span className="status__sep" />
          <svg
            viewBox="0 0 24 24"
            width="13"
            height="13"
            fill="none"
            stroke="#5E6C84"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          <span className="status__time">{lastUpdatedLabel}</span>
        </div>

        <button className="btn btn--primary" onClick={onRefresh} disabled={refreshing}>
          <svg
            className={refreshing ? 'spin' : undefined}
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
            <path d="M8 16H3v5" />
          </svg>
          Atualizar
        </button>
      </div>
    </header>
  );
}
