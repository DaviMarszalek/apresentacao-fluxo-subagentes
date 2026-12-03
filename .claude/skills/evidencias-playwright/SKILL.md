---
name: evidencias-playwright
description: Testa pela interface com o MCP do Playwright e gera evidências de ANTES (main) e DEPOIS (branch da funcionalidade) — screenshots numerados, vídeo e um relatório comparativo. O ANTES é gravado uma vez, no começo, enquanto os devs codam; o DEPOIS é gravado por parte, assim que ela é entregue.
---

# Evidências com Playwright: antes × depois

A ideia: rodar **o mesmo roteiro** na versão atual (`main`) e na versão nova (branch da funcionalidade),
com os mesmos prints nos mesmos passos. Quem olhar a evidência vê a diferença lado a lado.

**Tempo é curto (demo de 15 minutos):**
- O ANTES não muda durante o trabalho: grave **uma vez, no começo**, enquanto os devs ainda estão codando.
- Roteiro com **no máximo 3 passos por parte**. Só print do que mostra a mudança.
- Não grave de novo o que já foi gravado.

Ferramentas do MCP `playwright` usadas: `browser_navigate`, `browser_snapshot`, `browser_click`,
`browser_type`, `browser_select_option`, `browser_fill_form`, `browser_wait_for`,
`browser_take_screenshot`, `browser_start_video`, `browser_stop_video`, `browser_close`.

## 1. Escrever o roteiro (assim que a especificação existir)

A partir dos critérios de aceite (`docs/especificacao.md`), escreva `evidencias/roteiro.md`,
com os passos de todas as partes, cada um com o print esperado:

```markdown
# Roteiro
Massa: npm run db:seed (Sala Guaíba ocupada amanhã 09:00–10:00 e 10:00–11:00)

## Parte A — conflito-horario
1. Reservar a Sala Guaíba amanhã 09:30–10:30 → print `a1-reserva-conflitante`
2. Ver o resultado → print `a2-resultado`

## Parte B — agenda-dia
3. Escolher a Sala Guaíba e a data de amanhã → print `b1-agenda`
```

`<parte>` em kebab-case, descrevendo a parte (ex.: `conflito-horario`, `agenda-dia`).

## 2. Ambientes

| Execução | Onde | Porta | Banco |
|---|---|---|---|
| ANTES | `.worktrees/antes` (cópia da `main`) | 3000 | `npm run db:seed` dentro de `.worktrees/antes` |
| DEPOIS | pasta principal (branch da funcionalidade) | 3001 | `npm run db:seed` na pasta principal |

Rode o `db:seed` **imediatamente antes** de cada gravação, para as duas partirem da mesma massa.

## 3. Gravar o ANTES — uma vez, no começo

1. `browser_start_video` com `filename: "evidencias/antes/video.webm"`, `size: { width: 1280, height: 720 }`.
2. `browser_navigate` para `http://localhost:3000`.
3. Para cada passo do roteiro (todas as partes):
   - `browser_snapshot` para achar os elementos (não chute seletores);
   - execute a ação; `browser_wait_for` quando houver resposta da API;
   - `browser_take_screenshot` com `filename: "evidencias/antes/<print>.png"`.
4. `browser_stop_video` e `browser_close`.

Passo de algo que ainda não existe (ex.: a agenda nova): o print do ANTES mostra que não existia. Não perca tempo procurando.

## 4. Gravar o DEPOIS — por parte, assim que ela for entregue

Avise os devs (`VOU GRAVAR <parte> na 3001`) e grave sem esperar resposta: eles evitam editar `public/` até o `GRAVAÇÃO CONCLUÍDA`.
Suba o servidor da pasta principal na 3001 logo antes, para refletir o código atual.

Mesmos passos da parte no roteiro, mesmos dados digitados, salvando em `evidencias/<parte>/depois/`
(vídeo `evidencias/<parte>/depois/video.webm`, prints com o mesmo nome do ANTES). Feche com `browser_close`.

## 5. Relatório

`evidencias/<parte>/relatorio.md`, curto:

```markdown
# Evidências — Parte A (conflito de horário)
ANTES: main @ <hash> · DEPOIS: feat/<funcionalidade> @ <hash>
Vídeos: [antes](../antes/video.webm) · [depois](depois/video.webm)

| Passo | Antes | Depois | Resultado |
|---|---|---|---|
| Reservar 09:30–10:30 na Guaíba | ![](../antes/a2-resultado.png) | ![](depois/a2-resultado.png) | ✅ antes aceitava; agora bloqueia com mensagem clara |

Critérios: A1 ✅ · A2 ✅ · A3 ❌ (ver problema 1)
Problemas: 1. ...
```

Hash curto: `git rev-parse --short HEAD` em cada pasta.

## 6. Reteste

Parte reprovada e corrigida → grave **só o DEPOIS daquela parte** de novo e acrescente `Reteste N: <resultado>` no relatório.

## Regras
- Nunca deixe evidência solta em `evidencias/_tmp/` (pasta de saída padrão do MCP): mova ou apague.
- Sempre `browser_close` ao terminar uma gravação.
- O print precisa mostrar o que importa (a mensagem, a linha da tabela). Se não aparece, role ou use `fullPage: true`.
