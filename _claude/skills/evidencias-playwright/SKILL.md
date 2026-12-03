---
name: evidencias-playwright
description: Testa uma parte pela interface com o MCP do Playwright e gera evidências de ANTES (main) e DEPOIS (branch da funcionalidade) — screenshots numerados, vídeo de cada execução e um relatório comparativo. Use em toda tarefa de teste de QA que tenha impacto visível na tela.
---

# Evidências com Playwright: antes × depois

A ideia: rodar **o mesmo roteiro** duas vezes — na versão atual (`main`) e na versão nova (branch da funcionalidade) —
gravando vídeo e tirando os mesmos prints nos mesmos passos. Quem olhar a evidência vê a diferença lado a lado.

Ferramentas do MCP `playwright` usadas: `browser_navigate`, `browser_snapshot`, `browser_click`,
`browser_type`, `browser_select_option`, `browser_fill_form`, `browser_wait_for`,
`browser_take_screenshot`, `browser_start_video`, `browser_stop_video`, `browser_close`.

## 1. Escrever o roteiro antes de abrir o navegador

A partir dos critérios de aceite da parte (`docs/especificacao.md`), escreva o roteiro em
`evidencias/<parte>/roteiro.md` — uma lista numerada de passos curtos, cada um com o print esperado:

```markdown
# Roteiro — Parte A (conflito de horário)
Massa: npm run db:seed (Sala Guaíba ocupada amanhã 09:00–10:00 e 10:00–11:00)

1. Abrir a página inicial → print `01-inicio`
2. Preencher reserva na Sala Guaíba, amanhã, 09:30–10:30 → print `02-formulario-preenchido`
3. Clicar em Reservar → print `03-resultado`
4. Rolar até a lista de reservas → print `04-lista`
```

`<parte>` em kebab-case, descrevendo a parte (ex.: `conflito-horario`, `agenda-dia`).

## 2. Preparar os dois ambientes

| Execução | Onde | Porta | Banco |
|---|---|---|---|
| ANTES | `.worktrees/antes` (cópia da `main`) | 3000 | `npm run db:seed` dentro de `.worktrees/antes` |
| DEPOIS | pasta principal (branch da funcionalidade) | 3001 | `npm run db:seed` na pasta principal |

Os dois devs trabalham na pasta principal. **Antes de gravar o DEPOIS**, avise os dois e espere o `ok`
(eles evitam editar `public/` durante a gravação). Suba o servidor do DEPOIS logo antes de gravar,
para ele refletir o código atual.

Cada pasta tem o seu próprio `data/db.json`, então as duas execuções não interferem uma na outra.
Rode o `db:seed` **imediatamente antes** de cada gravação, para as duas partirem da mesma massa.

## 3. Gravar a execução ANTES

1. `browser_start_video` com `filename: "evidencias/<parte>/antes/video.webm"`, `size: { width: 1280, height: 720 }`, `cursor: true`.
2. `browser_navigate` para `http://localhost:3000`.
3. Para cada passo do roteiro:
   - use `browser_snapshot` para achar os elementos (não chute seletores);
   - execute a ação;
   - `browser_wait_for` pelo texto esperado quando houver resposta da API;
   - `browser_take_screenshot` com `filename: "evidencias/<parte>/antes/NN-nome-do-passo.png"`.
4. `browser_stop_video`.

## 4. Gravar a execução DEPOIS

Exatamente os mesmos passos e os mesmos nomes de arquivo, trocando:
- a pasta `antes/` por `depois/`;
- a URL pela porta 3001.

Mesmos dados digitados, mesma ordem. Se a versão nova tiver um passo extra (ex.: uma tela de agenda nova),
inclua o passo nas duas execuções — no ANTES ele mostra que a funcionalidade não existia.

## 5. Relatório comparativo

Crie `evidencias/<parte>/relatorio.md`:

```markdown
# Evidências — Parte A (conflito de horário)

- Data: AAAA-MM-DD · QA: qa
- ANTES: main @ <hash curto> · DEPOIS: feat/<parte> @ <hash curto>
- Vídeos: [antes](antes/video.webm) · [depois](depois/video.webm)

| # | Passo | Antes | Depois | Resultado |
|---|---|---|---|---|
| 1 | Abrir a página | ![](antes/01-inicio.png) | ![](depois/01-inicio.png) | ✅ igual |
| 3 | Reservar 09:30–10:30 na Guaíba | ![](antes/03-resultado.png) | ![](depois/03-resultado.png) | ✅ antes aceitava; agora bloqueia com mensagem clara |

## Critérios de aceite
- [x] A1 — ...
- [ ] A2 — ... (❌ ver problema 1)

## Problemas encontrados
1. ...
```

Hash curto: `git rev-parse --short HEAD` em cada pasta.

## 6. Reteste

Se a parte for reprovada e o dev corrigir, grave **só o DEPOIS de novo**, substituindo os arquivos de `depois/`,
e acrescente no relatório uma linha `Reteste N: <data> — <resultado>`.

## Regras
- Um arquivo por passo, numerado com dois dígitos (`01-`, `02-`), em kebab-case.
- Nunca deixe evidência solta em `evidencias/_tmp/` (pasta de saída padrão do MCP): mova ou apague.
- Feche o navegador (`browser_close`) ao terminar, para não deixar sessão aberta para o próximo teste.
- Evidência é para humanos: o print precisa mostrar o que importa (a mensagem, a linha da tabela).
  Se não aparece na tela, role ou use `fullPage: true`.
