// Cliente do Trello — roda APENAS no servidor. As credenciais ficam em
// variáveis de ambiente e nunca são enviadas ao navegador.

const STAGE_PATTERNS = [
  [/(conclu|done|feito|finaliz)/, 'concluido'],
  [/(valida|aprov|revis)/, 'validacao'],
  [/(desenvolv|andamento|fazendo|doing|execu)/, 'desenvolvimento'],
  [/(ideia|banco|backlog)/, 'banco'],
];

// Mapeia o nome de uma lista do Trello para uma das 5 etapas do fluxo.
export function mapStage(name) {
  const n = (name || '').toLowerCase();
  for (const [re, stage] of STAGE_PATTERNS) {
    if (re.test(n)) return stage;
  }
  return 'aguardando';
}

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Trello ${res.status} em ${url.replace(/token=[^&]+/, 'token=***')}`);
  }
  return res.json();
}

// Busca as demandas (cards) do board configurado e normaliza para o formato
// que o front-end consome.
export async function fetchTrelloCards(config) {
  const { key, token, boardId, boardName } = config;
  if (!key || !token) {
    throw new Error('Credenciais do Trello ausentes (TRELLO_KEY / TRELLO_TOKEN).');
  }
  const auth = `key=${encodeURIComponent(key)}&token=${encodeURIComponent(token)}`;

  // Resolve o board: por ID (preferível) ou por nome (busca aproximada).
  let resolvedBoardId = (boardId || '').trim();
  if (!resolvedBoardId) {
    const boards = await getJson(`https://api.trello.com/1/members/me/boards?fields=name&${auth}`);
    const want = (boardName || 'Central de Inteligência').toLowerCase();
    const match = boards.find((b) => (b.name || '').toLowerCase().includes(want)) || boards[0];
    if (!match) throw new Error('Nenhum board encontrado para essas credenciais.');
    resolvedBoardId = match.id;
  }

  const [lists, raw] = await Promise.all([
    getJson(`https://api.trello.com/1/boards/${resolvedBoardId}/lists?fields=name&${auth}`),
    getJson(
      `https://api.trello.com/1/boards/${resolvedBoardId}/cards` +
        `?fields=name,idList,labels,dateLastActivity,badges&members=true&member_fields=fullName&${auth}`,
    ),
  ]);

  const listName = {};
  lists.forEach((l) => {
    listName[l.id] = l.name;
  });

  const now = Date.now();
  return raw.map((c) => {
    const ln = listName[c.idList] || '';
    const badges = c.badges || {};
    const idle = c.dateLastActivity
      ? Math.floor((now - new Date(c.dateLastActivity).getTime()) / 86400000)
      : 0;
    return {
      id: c.id,
      name: c.name,
      stage: mapStage(ln),
      members: (c.members || []).map((m) => (m.fullName || '').split(' ')[0]).filter(Boolean),
      nature: c.labels && c.labels.length && c.labels[0].name ? c.labels[0].name : null,
      done: badges.checkItemsChecked || 0,
      total: badges.checkItems || 0,
      idle,
    };
  });
}
