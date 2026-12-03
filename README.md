# Reserva de Salas — demo de multi-agentes

App simples de reserva de salas (Node + Express + JS puro) que serve de palco para um
**time de agentes do Claude Code trabalhando em paralelo**: orquestrador, analista, devops,
dois devs, QA, UX e um dev que abre o PR.

Você fala só com o **orquestrador**; ele distribui o trabalho para os outros agentes.

---

## Passo 1 — Instale o Claude Code e o Git

Só isso. Todo o resto (Node, dependências, banco, Chrome, Playwright, GitHub CLI) a skill do Passo 3 instala.

## Passo 2 — Faça o fork e baixe o projeto

1. No GitHub, clique em **Fork** em https://github.com/LuizKirsch/apresentacao-fluxo-subagentes.
2. Clone o **seu** fork:

```bash
git clone https://github.com/<seu-usuario>/apresentacao-fluxo-subagentes.git
cd apresentacao-fluxo-subagentes
```

O PR que o time de agentes abre no fim vai para o seu fork, não para o repositório original.

## Passo 3 — Rode a skill de configuração

```bash
claude
```

1. Aceite **confiar no projeto** quando o Claude Code perguntar.
2. Digite **`/configurar-ambiente`** e aprove os comandos que ele pedir.
3. Espere o relatório `AMBIENTE OK` e feche a sessão (`/exit`).

Se o relatório pedir, faça login no GitHub com `! gh auth login` (só é preciso para o agente abrir o PR).

## Passo 4 — Rode a demo

```bash
claude --agent orquestrador
```

1. Cole o texto de [`docs/pedido-demo.md`](docs/pedido-demo.md).
2. Acompanhe:
   - **↑ ↓** no painel abaixo do prompt escolhe um agente; **Enter** abre a conversa dele.
   - **Ctrl+T** mostra/esconde a lista de tarefas compartilhada.
   - Pedidos de permissão aparecem na sessão do orquestrador. `git push` e `gh` **não** estão
     pré-aprovados de propósito: você aprova o PR ao vivo.

O roteiro da apresentação (com plano B) está em [`docs/roteiro-apresentacao.md`](docs/roteiro-apresentacao.md).

> **Painéis separados** (um terminal por agente) exigem tmux ou iTerm2. No Windows o modo padrão
> (tudo no mesmo terminal) funciona sem instalar nada; para painéis, use WSL + tmux e
> `claude --teammate-mode tmux`.

## Passo 5 — Resete entre ensaios

```bash
git switch main
git worktree remove --force .worktrees/antes
git branch                      # veja a branch feat/* criada no ensaio
git branch -D <branch-feat>
git checkout -- docs/decisoes.md
rm -rf data docs/especificacao.md docs/revisao-ux.md docs/contratos/*.md
# apague as pastas de evidências do ensaio, mantendo evidencias/README.md
npm run db:seed
```

No GitHub, feche o PR de teste e apague a branch remota.

---

## Comandos úteis

| Comando | O que faz |
|---|---|
| `npm start` | sobe o app em http://localhost:3000 |
| `npm run dev` | sobe o app reiniciando a cada mudança |
| `npm test` | roda os testes |
| `npm run db:seed` | banco com dados de demo |
| `npm run db:reset` | banco vazio |
| `npm run db:status` | mostra o que tem no banco |
| `docker compose up` | alternativa: sobe o app em container |

## Estrutura

```
.
├── CLAUDE.md                  # contexto + regras do time (todo agente lê)
├── .mcp.json                  # MCP do Playwright (usado pelo QA)
├── .claude/
│   ├── settings.json          # liga o Agent Teams e pré-aprova comandos comuns
│   ├── rules/                 # padrões de código: geral, backend, frontend, testes
│   ├── agents/                # um arquivo por papel (orquestrador, analista, devops, dev, qa, ux, dev-github)
│   └── skills/                # configurar-ambiente, preparar-ambiente, evidencias-playwright,
│                              # contrato-de-arquivo, checklist-qa, revisao-ux, escalar-duvida, abrir-pr
├── docs/
│   ├── contexto-produto.md    # regras de negócio
│   ├── pedido-demo.md         # o texto que você cola ao vivo
│   ├── roteiro-apresentacao.md
│   ├── decisoes.md            # o time registra decisões aqui
│   └── contratos/             # contratos entre dev-a e dev-b
├── evidencias/                # prints, vídeos e relatórios do QA
├── scripts/db.js              # reset/seed/status do banco
├── src/                       # backend (rotas, serviços, banco JSON)
├── public/                    # front (HTML + JS puro)
└── tests/
```
