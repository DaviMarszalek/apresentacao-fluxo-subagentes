# Reserva de Salas — time de agentes

Este repositório é um app pequeno de reserva de salas de reunião (Node + Express + JS puro)
usado para demonstrar um **time de agentes trabalhando em paralelo**.
Todo agente deste time lê este arquivo. As regras abaixo valem para todos.

## O produto

- Contexto de negócio: `docs/contexto-produto.md`
- Backend: `src/` (rotas em `src/routes/`, regras em `src/services/`, banco JSON em `src/store.js`)
- Front: `public/` (HTML + JS puro, sem build)
- Testes: `tests/` — rodar com `npm test`
- Banco (JSON): `npm run db:seed` (dados de demo) · `npm run db:reset` · `npm run db:status`
- Subir o app: `npm start` → http://localhost:3000
- Evidências de QA (Playwright MCP): `evidencias/<parte>/`

## Padrões de código

Ficam em `.claude/rules/` e valem para todos os agentes:

| Arquivo | Quando é carregado | O que cobre |
|---|---|---|
| `geral.md` | Sempre | Nomes, funções, comentários, commits, definição de pronto |
| `backend.md` | Ao mexer em `src/` | Camadas, rotas, erros e status HTTP, validação, datas |
| `frontend.md` | Ao mexer em `public/` | JS sem framework, segurança (`escapar()`), HTML, CSS |
| `testes.md` | Ao mexer em `tests/` | `node:test`, nomes de teste, casos de borda, regressão |

Cada agente em `.claude/agents/` tem ainda uma seção "Padrões do seu papel".
Em caso de conflito entre um pedido e um padrão, o padrão vale — e a divergência é escalada ao `team-lead`.

## O time

| Nome no time | Papel | Definição |
|---|---|---|
| `team-lead` | **Orquestrador** — único que fala com o humano | `.claude/agents/orquestrador.md` |
| `analista` | Transforma o pedido em especificação e responde dúvidas de regra de negócio | `.claude/agents/analista.md` |
| `devops` | Prepara o ambiente, a branch da funcionalidade e a cópia da main | `.claude/agents/devops.md` |
| `dev-a`, `dev-b` | Desenvolvem em paralelo na mesma branch, conversando entre si | `.claude/agents/dev.md` |
| `qa` | Testa cada entrega assim que ela fica pronta | `.claude/agents/qa.md` |
| `ux` | Consultora de interface, disponível a qualquer momento | `.claude/agents/ux.md` |
| `dev-github` | Confere a branch e abre o PR | `.claude/agents/dev-github.md` |

## Regra de ouro: quem fala com quem

**Nenhum agente fala com o humano, exceto o orquestrador.**
Não use AskUserQuestion. Não pare esperando resposta do usuário.

Quando tiver uma dúvida, siga esta ordem:

1. **Resolva com o colega certo** (mensagem direta pelo nome):
   - Regra de negócio, escopo, critério de aceite → `analista`
   - Tela, texto, fluxo, mensagem de erro → `ux`
   - Conflito de código, arquivo compartilhado, interface entre partes → o outro dev
   - Ambiente, dependência, porta, servidor → `devops`
2. **Se o colega não souber, ou vocês discordarem** → escale ao `team-lead` usando a skill `escalar-duvida`.
3. **Só o `team-lead` decide se a dúvida vai para o humano.** Ele agrupa as dúvidas do time e pergunta de uma vez.

Recebeu um `shutdown_request` do `team-lead`? Responda `shutdown_response` com `approve: true` na hora e pare:
seu trabalho foi aceito. Só recuse se estiver no meio de um commit, e diga por quê.

Enquanto espera uma resposta escalada, **não fique parado**: avance no que não depende dela
e deixe a parte bloqueada isolada e sinalizada.

## Trabalho em paralelo

- O trabalho é em paralelo, não em etapas. Ninguém espera a funcionalidade inteira ficar pronta:
  quando uma tarefa termina, a próxima que depende dela já começa.
- **Os dois devs trabalham na mesma branch e na mesma pasta** (a pasta principal). Não existe merge entre partes:
  a integração acontece enquanto eles trabalham, conversando.
- **Antes de codar**, os devs fecham um contrato (skill `contrato-de-arquivo`): quem é dono de cada trecho e quem
  escreve o que os dois usam. Fica registrado em `docs/contratos/`.
- **Arquivo compartilhado** só é editado depois de `EDITANDO <arquivo>` → `ok` do outro dev, e liberado com `LIBERADO <arquivo>`.
- **Commits só com os próprios arquivos**, pelo caminho. Nunca `git add .`.
- `.worktrees/antes` é uma cópia da `main` para o QA comparar antes × depois. **Ninguém edita nela.**
- Use a lista de tarefas compartilhada: marque a tarefa como em andamento ao começar e como concluída ao terminar.
  Tarefa concluída sem `npm test` passando não é tarefa concluída.

## Tempo: a demo inteira cabe em 15 minutos

Meta: **PR aberto em até 12 minutos** depois que o pedido é colado. Para isso, todo agente:
- Faz o mínimo que cumpre o critério de aceite. Nada de melhoria, refatoração ou documento extra.
- Escreve curto: mensagens em poucas linhas, documentos de no máximo uma tela.
- Não espera quando pode adiantar algo que não depende de ninguém.
- Problema que não bloqueia o uso vira pendência no PR, não nova rodada de trabalho.

## Rastro para a plateia

Esta é uma demo. Deixe o raciocínio visível:
- Ao mandar mensagem para um colega, diga **por que** está falando com ele.
- Decisões importantes vão para `docs/decisoes.md` (uma linha por decisão: quem decidiu, o quê, por quê).
