# Roteiro da apresentação

## Antes do dia

- [ ] Rodar a demo inteira pelo menos duas vezes do zero (ver "Resetar" no README).
- [ ] **Gravar uma execução completa** (tela + terminal). Se travar ao vivo, troque para a gravação.
- [ ] `gh auth status` ok e repositório já publicado no GitHub.
- [ ] `npm install` e `npm run mcp:verificar` ok, **antes** de abrir o Claude Code.
- [ ] Abrir o Claude Code na pasta uma vez e aceitar a confiança no projeto e no MCP (para o aviso não aparecer ao vivo).
- [ ] `claude mcp list` mostra o `playwright` conectado + teste de fumaça (print e 3 s de vídeo).
- [ ] `npm run db:seed` no dia da apresentação (as reservas de exemplo são sempre para "amanhã").
- [ ] Fonte do terminal grande o suficiente para quem está no fundo da sala.
- [ ] Abrir no navegador: o app (localhost:3000) e a página de PRs do repositório.

## Parte 1 — Conceitos (curta)

1. **Agente** = modelo + ferramentas + objetivo, rodando em loop até terminar.
2. **Contexto do projeto** (`CLAUDE.md`): o que todo agente sabe ao nascer.
   **Padrões de código** (`.claude/rules/`): carregados sozinhos quando o agente mexe no arquivo —
   `backend.md` só entra quando alguém toca em `src/`. É o "guia de estilo" do time, sem ninguém precisar lembrar.
3. **Skills** (`.claude/skills/`): procedimentos empacotados que o agente carrega quando precisa.
   Mostre uma (`contrato-de-arquivo`) — é só um markdown. Qualquer pessoa do time escreve uma.
4. **Subagentes vs. time de agentes**: subagente faz e devolve o resultado para quem chamou;
   no time, os agentes têm uma lista de tarefas compartilhada e conversam entre si.
5. **O desenho deste time**: mostre a hierarquia e a regra de ouro (só o orquestrador fala com o humano).

```
                    Você
                     ▲ │
                     │ ▼
                Orquestrador
                     ▲
     escala só o que o time não resolveu
                     │
 ┌──────────────────┴────────────────────────────────┐
 │ Analista · DevOps · Dev A · Dev B · QA · UX · Dev GitHub │
 └───────────────────────────────────────────────────┘
```

## Parte 2 — Demo ao vivo

Mostre o app antes: crie duas reservas sobrepostas na mesma sala e mostre que o sistema aceita.

Inicie: `claude --agent orquestrador` e cole o texto de `docs/pedido-demo.md`.

Momentos para apontar (a ordem exata varia a cada execução):

| Momento | O que mostrar | Por que importa |
|---|---|---|
| Lista de tarefas criada | `Ctrl+T` — tarefas com dependências | O plano é um grafo, não uma fila |
| Analista e DevOps juntos | Os dois trabalhando ao mesmo tempo | Paralelo desde o começo |
| Dúvida das 10:00 | Analista → orquestrador → **você** | Escalonamento: só sobe o que ninguém resolve |
| Contrato entre devs | Mensagens dev-a ↔ dev-b, `docs/contratos/` | Mesma branch, mesma pasta: os dois precisam da mesma consulta ("reservas da sala no dia") — quem escreve? |
| Pedindo a vez | `EDITANDO reservas.service.js` → `ok` → `LIBERADO` entre os devs | Dois agentes no mesmo arquivo sem um apagar o outro |
| QA começa antes do fim | QA testando a parte A com a parte B ainda em andamento | Fluxo contínuo, não em etapas |
| UX e dev resolvem sozinhos | Dev pergunta como mostrar o conflito; UX responde com o texto exato | Nem tudo precisa subir |
| QA abre o navegador sozinho | Chrome abrindo e o QA clicando/preenchendo pela interface, gravando | Teste de tela sem ninguém encostar no mouse |
| Evidência antes × depois | Abrir `evidencias/<parte>/relatorio.md`: print da main aceitando o conflito ao lado da branch bloqueando, e os dois vídeos | A prova da mudança fica anexada ao PR |
| QA cobra padrão | QA reprova citando a regra de `.claude/rules/` (ex.: regra de negócio na rota) | Padrão vira critério objetivo, não opinião |
| QA não para | QA avisa a UX e continua testando | Um problema não trava o time |
| PR aberto | Página do PR no GitHub, com decisões e responsáveis | Entrega rastreável |

Use as setas ↑↓ no painel de agentes + Enter para abrir a conversa de um agente e mostrar a plateia.
**Não mande mensagem direto para os agentes** — a regra é que só o orquestrador fala com você.

## Parte 3 — Fechamento

- Custo: cada agente é uma sessão separada; um time gasta bem mais tokens que um agente só.
  Vale para trabalho que realmente se beneficia de paralelo.
- Quando **não** usar: tarefas pequenas, sequenciais, ou muito acopladas num arquivo só.
- Como cada área pode começar amanhã: uma skill com o checklist que vocês já usam.

## Se algo der errado ao vivo

| Sintoma | O que fazer |
|---|---|
| Orquestrador começa a codar sozinho | "Espere os teammates terminarem as tarefas deles." |
| Criou subagentes em vez de time | "Crie um agent team com os teammates definidos em .claude/agents." |
| Tarefa parece travada | Abrir o agente no painel e ver; pedir ao orquestrador para cutucar o dono |
| Demorando demais | Troque para a gravação e comente por cima |
