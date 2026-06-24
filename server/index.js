import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchTrelloCards } from './trello.js';
import { demoCards } from './demo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

const config = {
  key: process.env.TRELLO_KEY || '',
  token: process.env.TRELLO_TOKEN || '',
  boardId: process.env.TRELLO_BOARD_ID || '',
  boardName: process.env.TRELLO_BOARD_NAME || 'Central de Inteligência',
};
const REFRESH_MS = Number(process.env.REFRESH_INTERVAL_MS || 5 * 60 * 1000);
const PORT = Number(process.env.PORT || 3001);
const hasCredentials = Boolean(config.key && config.token);

// ── Cache compartilhado entre todos os visitantes ───────────────────────────
// Em vez de cada navegador bater na API do Trello (expondo o token), o servidor
// busca uma vez, guarda aqui e serve o mesmo snapshot a todo mundo.
let cache = {
  cards: demoCards(),
  source: hasCredentials ? 'pending' : 'demo',
  lastUpdated: null,
  error: null,
};
let inflight = null;

async function refresh() {
  if (!hasCredentials) return cache;
  if (inflight) return inflight;
  inflight = (async () => {
    try {
      const cards = await fetchTrelloCards(config);
      cache = { cards, source: 'trello', lastUpdated: Date.now(), error: null };
    } catch (err) {
      // Mantém o último snapshot bom (ou o demo) e sinaliza o erro.
      console.error('[trello] falha ao atualizar:', err.message);
      cache = {
        ...cache,
        source: cache.lastUpdated ? 'trello' : 'demo',
        error: err.message,
      };
    } finally {
      inflight = null;
    }
    return cache;
  })();
  return inflight;
}

const app = express();
app.disable('x-powered-by');

// Saúde do serviço (útil para health checks do Render).
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, source: cache.source, lastUpdated: cache.lastUpdated });
});

// Snapshot das demandas. ?refresh=1 força uma rebusca imediata no Trello.
app.get('/api/board', async (req, res) => {
  if (req.query.refresh === '1') {
    await refresh();
  } else if (hasCredentials && cache.source === 'pending') {
    await refresh();
  }
  res.set('Cache-Control', 'no-store');
  res.json({
    cards: cache.cards,
    source: cache.source,
    lastUpdated: cache.lastUpdated,
    error: cache.error,
    boardName: config.boardName,
    hasCredentials,
  });
});

// Front-end estático (build do Vite). SPA: tudo cai no index.html.
app.use(express.static(DIST_DIR));
app.get('*', (_req, res) => {
  res.sendFile(path.join(DIST_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Painel Trello rodando em http://localhost:${PORT}`);
  console.log(hasCredentials ? '→ Fonte: Trello ao vivo' : '→ Fonte: dados demo (sem credenciais)');
  if (hasCredentials) {
    refresh();
    setInterval(refresh, REFRESH_MS);
  }
});
