---
name: abrir-pr
description: Confere a branch da funcionalidade (onde os dois devs já trabalharam juntos), commita documentação e evidências, roda os testes e abre o Pull Request no GitHub com o gh CLI. Use quando todas as partes estiverem aprovadas pelo QA e pela UX.
---

# Abrir o Pull Request

Pré-requisitos (confira antes de começar):
- `gh auth status` autenticado.
- `git remote -v` mostra o `origin` no GitHub.
- Tarefas de QA e de UX concluídas na lista de tarefas.

## 1. Conferir a branch
Na pasta principal do repositório, que já está na branch da funcionalidade:
```
git branch --show-current     # deve ser feat/<funcionalidade>
git status
git log --oneline main..HEAD   # commits dos dois devs
```
Os dois devs trabalharam na mesma branch: **não há merge entre partes**.

Arquivo de código modificado e não commitado? Veja em `docs/contratos/` quem é o dono e peça para ele
commitar. Não commite código dos outros por conta própria.

Depois, inclua as evidências do QA e os documentos do time num commit próprio:
```
git add evidencias docs
git commit -m "docs(qa): evidências antes e depois e documentação do time"
```

## 2. Validar
```
npm test
```
Falhou → não abra o PR. Avise o `team-lead` e os dois devs com a saída do erro.

## 3. Publicar
```
git push -u origin feat/<funcionalidade>
```

## 4. Abrir o PR
Monte a descrição a partir dos arquivos do time e abra com:
```
gh pr create --repo <dono/repo do origin> --base main --title "<título curto>" --body-file <arquivo-com-a-descricao>
```

**Sempre passe `--repo` com o repositório do `origin`** (tire o `dono/repo` de `git remote get-url origin`).
O projeto costuma ser um fork: sem `--repo`, o `gh` abre o PR no repositório original, de outra pessoa.

Modelo da descrição:
```markdown
## O que muda
<2–3 linhas a partir de docs/especificacao.md>

## Como foi feito
Dois devs na mesma branch, com divisão combinada em `docs/contratos/`.
| Parte | Dev | Principais arquivos | QA |
|---|---|---|---|

## Decisões tomadas
<copiar de docs/decisoes.md>

## Como testar
1. `npm install && npm start`
2. <passo a passo na tela>

## Evidências do QA
| Parte | Relatório | Vídeo antes | Vídeo depois |
|---|---|---|---|
| A | [relatório](evidencias/<parte-a>/relatorio.md) | [antes](evidencias/antes/video.webm) | [depois](evidencias/<parte-a>/depois/video.webm) |

## Revisão de UX
<resumo de docs/revisao-ux.md, incluindo pendências desejáveis>

---
PR montado por um time de agentes (orquestrador, analista, devops, dev-a, dev-b, qa, ux, dev-github).
```

## 5. Avisar
Mande o link do PR para o `team-lead`.
