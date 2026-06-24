# Painel Trello — MAAS Central de Inteligência

Painel de gestão das demandas de um board do Trello: KPIs, distribuição por
etapa/natureza, carga por responsável, maturidade (checklists) e uma tabela das
demandas ativas paradas há mais de 30 dias.

Reimplementação **de produção** do protótipo de design (Claude Design), com uma
diferença essencial de arquitetura:

> 🔐 **O token do Trello fica no servidor**, em variável de ambiente. O navegador
> nunca o vê. Todos os visitantes recebem o mesmo *snapshot* em cache, então a
> API do Trello não é exposta nem martelada a cada aba aberta.

## Arquitetura

```
Navegador ──/api/board──►  Express (Node)  ──►  API do Trello
  (React)   (mesma origem)   guarda cache       (com o token secreto)
                             + refresh a cada 5 min
```

- **Front-end:** Vite + React + TypeScript (responsivo). Build estático em `dist/`.
- **Back-end:** `server/` (Express). Serve o `dist/` e expõe `/api/board`.
- **Atualização automática:**
  - O **servidor** rebusca o Trello em segundo plano a cada `REFRESH_INTERVAL_MS`
    (padrão 5 min) e guarda um snapshot compartilhado.
  - O **navegador** consulta `/api/board` a cada 30s (barato, bate no cache) e
    tem um botão **Atualizar** que força `?refresh=1`.
- **Fallback demo:** sem credenciais, o painel sobe com dados de demonstração.

## Rodando localmente

```bash
npm install
cp .env.example .env      # preencha TRELLO_KEY, TRELLO_TOKEN, TRELLO_BOARD_ID

# opção A — produção (build + servidor servindo tudo na 3001)
npm run build && npm start

# opção B — desenvolvimento (Vite 5173 + servidor 3001, com proxy /api)
npm run dev:server        # terminal 1
npm run dev               # terminal 2
```

Sem `.env`, o painel roda com dados demo.

## Variáveis de ambiente

| Variável              | Obrigatória | Descrição                                                        |
| --------------------- | ----------- | ---------------------------------------------------------------- |
| `TRELLO_KEY`          | sim¹        | API key do Trello (https://trello.com/power-ups/admin).          |
| `TRELLO_TOKEN`        | sim¹        | Token de acesso — **use um token somente leitura**.              |
| `TRELLO_BOARD_ID`     | recomendado | ID do board. Se vazio, busca pelo nome.                          |
| `TRELLO_BOARD_NAME`   | não         | Nome usado na busca quando não há ID. Padrão: Central de Inteligência. |
| `REFRESH_INTERVAL_MS` | não         | Intervalo do refresh em segundo plano (ms). Padrão: 300000 (5 min). |
| `PORT`                | não         | O Render injeta automaticamente; local cai no 3001.             |

¹ Sem `TRELLO_KEY`/`TRELLO_TOKEN` o painel funciona em modo demo.

### Gerando um token somente leitura

Substitua `SUA_KEY` e abra no navegador (logado no Trello):

```
https://trello.com/1/authorize?key=SUA_KEY&name=Painel%20MAAS&scope=read&expiration=never&response_type=token
```

O Trello mostra o token na tela — copie para `TRELLO_TOKEN`.

## Deploy no Render

1. Suba este repositório no GitHub.
2. No Render: **New + → Blueprint** e aponte para o repo (ele lê o `render.yaml`).
3. Preencha os secrets `TRELLO_KEY`, `TRELLO_TOKEN` e `TRELLO_BOARD_ID`.
4. Deploy. O Render roda `npm install && npm run build` e sobe com `npm start`.

**Atualização automática do código:** com `autoDeploy: true`, todo push na branch
conectada dispara um novo deploy.

**Atualização automática dos dados:** acontece sozinha pelo refresh do servidor —
não depende de redeploy nem de ter alguém com a página aberta.

> Observação sobre o plano free do Render: o serviço hiberna após ~15 min sem
> tráfego. Ao acordar (próximo acesso) ele rebusca o Trello na hora. Para manter
> 100% sempre quente, use um plano pago ou um ping externo periódico.
