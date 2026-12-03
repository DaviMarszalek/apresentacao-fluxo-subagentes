# Reserva de Salas — demo de multi-agentes

App simples de reserva de salas (Node + Express + JS puro) que serve de palco para um
**time de agentes do Claude Code trabalhando em paralelo**: orquestrador, analista, devops,
dois devs, QA, UX e um dev que abre o PR.

Você fala só com o **orquestrador**; ele distribui o trabalho para os outros agentes.

---

## Passo 1 — Instale os requisitos

| Ferramenta | Para quê |
|---|---|
| **Node 20+** | rodar o app e os testes |
| **Git** | branch da funcionalidade |
| **Google Chrome** | o QA testa a tela pelo Playwright |
| **Claude Code** atualizado | o time de agentes (Agent Teams) |
| **GitHub CLI (`gh`)** autenticado (`gh auth login`) | o agente `dev-github` abre o PR |

## Passo 2 — Baixe o projeto

```bash
git clone https://github.com/LuizKirsch/apresentacao-fluxo-subagentes.git
cd apresentacao-fluxo-subagentes
```

## Passo 3 — Ative a configuração dos agentes

A configuração do Claude Code está guardada com `_` no lugar do `.` para não ser carregada
por engano. Renomeie antes de usar:

```bash
# macOS / Linux / Git Bash
mv _claude .claude
mv _mcp.json .mcp.json
```

```powershell
# PowerShell
Rename-Item _claude .claude
Rename-Item _mcp.json .mcp.json
```

> **macOS/Linux:** o `.mcp.json` vem no formato do Windows (`cmd /c npx ...`). Troque por:
> ```json
> "command": "npx",
> "args": ["--no", "--", "playwright-mcp", "--caps=devtools", "--viewport-size=1280x720", "--output-dir=evidencias/_tmp"]
> ```

> **Atalho:** depois de renomear, abra `claude` na pasta e rode **`/configurar-ambiente`**.
> A skill faz o Passo 4 inteiro sozinha: confere o Node, roda `npm install`, popula o banco, roda os
> testes, sobe o app, verifica o MCP do Playwright e o Chrome, e no fim mostra um relatório `AMBIENTE OK`.
> Depois **feche essa sessão** e siga para o Passo 5: o MCP só conecta numa sessão aberta depois do `npm install`.
> Faça isso antes da apresentação, não ao vivo.

## Passo 4 — Instale e teste o app (manual)

```bash
npm install          # instala o Express e o MCP do Playwright (versão travada)
npm run db:seed      # cria o banco com reservas de exemplo para amanhã
npm test             # deve passar tudo
npm start            # abra http://localhost:3000
```

Confira o MCP do Playwright: `npm run mcp:verificar` (deve mostrar a versão).

> Rode o `npm install` **antes** de abrir o Claude Code. Se esquecer, rode `/mcp` dentro da sessão para reconectar.

## Passo 5 — Rode a demo

```bash
claude --agent orquestrador
```

1. Na primeira vez, aceite **confiar no projeto** (sem isso as definições de `.claude/agents/` não valem).
2. Cole o texto de [`docs/pedido-demo.md`](docs/pedido-demo.md).
3. Acompanhe:
   - **↑ ↓** no painel abaixo do prompt escolhe um agente; **Enter** abre a conversa dele.
   - **Ctrl+T** mostra/esconde a lista de tarefas compartilhada.
   - Pedidos de permissão aparecem na sessão do orquestrador. `git push` e `gh` **não** estão
     pré-aprovados de propósito: você aprova o PR ao vivo.

O roteiro da apresentação (com plano B) está em [`docs/roteiro-apresentacao.md`](docs/roteiro-apresentacao.md).

> **Painéis separados** (um terminal por agente) exigem tmux ou iTerm2. No Windows o modo padrão
> (tudo no mesmo terminal) funciona sem instalar nada; para painéis, use WSL + tmux e
> `claude --teammate-mode tmux`.

## Passo 6 — Resete entre ensaios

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
├── _mcp.json → .mcp.json      # MCP do Playwright (usado pelo QA)
├── _claude/  → .claude/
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
