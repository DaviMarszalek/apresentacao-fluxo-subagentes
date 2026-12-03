---
name: preparar-ambiente
description: Prepara o repositório para o time trabalhar numa funcionalidade — cria a branch onde os dois devs vão trabalhar juntos e uma cópia da main à parte para o QA gravar o "antes". Use quando o time for começar uma funcionalidade nova.
---

# Preparar o repositório para a funcionalidade

Como o time trabalha:
- **Os dois devs trabalham na mesma branch e na mesma pasta** (a pasta principal do repositório).
  Eles combinam por mensagem quem mexe em quê (skill `contrato-de-arquivo`).
- **A versão atual (`main`) fica numa pasta à parte**, `.worktrees/antes`, só para o QA comparar antes × depois.

## Passos

1. **Conferir o repositório**
   - `git status` limpo e pelo menos um commit. Sem commit → avise o `team-lead` em vez de criar um.
   - Esteja na `main` (ou `master`) atualizada.

2. **Base verde**
   - A máquina já deve ter passado pela skill `configurar-ambiente`. Se não passou, faça isso primeiro.
   - `npm test` na `main`. Falhou → pare e avise o `team-lead`: ninguém começa sobre base quebrada.

3. **Branch da funcionalidade, na pasta principal**
   Nome `feat/<funcionalidade-em-kebab-case>`, tirado do pedido ou de `docs/especificacao.md`
   (ex.: `feat/reserva-sem-conflito`):
   ```
   git switch -c feat/<funcionalidade>
   ```
   Arquivos que a analista já escreveu e ainda não foram commitados vêm junto — não há problema.

4. **Cópia da main para o "antes"**
   ```
   git worktree add .worktrees/antes main
   cd .worktrees/antes && npm install && npm run db:seed && npm test
   ```
   A pasta `.worktrees/` já está no `.gitignore`. **Ninguém edita nada dentro dela.**

5. **Banco da pasta principal**
   ```
   npm run db:seed
   ```
   Cada pasta tem o seu próprio `data/db.json`, então o "antes" e o "depois" não se misturam.

6. **Portas**
   | O quê | Pasta | Porta |
   |---|---|---|
   | Antes (main) | `.worktrees/antes` | 3000 |
   | Depois (branch da funcionalidade) | pasta principal | 3001 |

   Linux/macOS: `PORT=3001 npm start` · PowerShell: `$env:PORT=3001; npm start`

7. **Avisar o time** — mensagem para `team-lead`, `dev-a`, `dev-b` e `qa`:
   ```
   AMBIENTE PRONTO
   Branch de trabalho: feat/<funcionalidade> (pasta principal) — os dois devs trabalham aqui
   Antes: .worktrees/antes (main) na porta 3000 — não editar
   Depois: pasta principal na porta 3001
   ```

## Limpeza (só quando o `team-lead` pedir, depois do PR)
```
git worktree remove .worktrees/antes
```
