---
name: configurar-ambiente
description: Configura a máquina do zero para rodar o projeto — instala o que faltar (Node, Chrome, gh), instala dependências, sobe e popula o banco, roda os testes, confirma que o app responde e que o MCP do Playwright está pronto. Use na primeira vez no projeto, em máquina nova, ou quando o ambiente quebrar.
---

# Configurar o ambiente

Objetivo: sair de "acabei de clonar" para "pronto para rodar `claude --agent orquestrador`".
A pessoa que rodou a skill **não deve precisar configurar nada à mão**: você faz tudo.

## Quem está rodando

- **Uma pessoa rodou `/configurar-ambiente`** (sessão normal, sem time): você resolve tudo.
  Quando faltar um programa, instale com o comando da tabela — o Claude Code pede a permissão da pessoa
  antes de executar. Só pare se ela recusar ou se a instalação falhar.
- **Você é o `devops` do time**: instalar programas é decisão do humano. Não instale; escale ao `team-lead`
  com a versão encontrada e o comando sugerido. Os outros passos você faz normalmente.

Execute os passos **em ordem**. Detecte o sistema primeiro (`uname` no bash; `$env:OS` no PowerShell)
e use a linha do sistema detectado nas tabelas.

## 1. Node.js (mínimo 20, recomendado 22 — `.nvmrc`)

```
node -v
```

Ausente ou menor que 20 → instale:

| Sistema | Comando |
|---|---|
| Windows | `winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements` |
| macOS | `brew install node@22` (sem Homebrew: avise a pessoa para instalar em https://brew.sh) |
| Linux | `curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh \| bash` e depois `. ~/.nvm/nvm.sh && nvm install` |

No Windows, o terminal atual não enxerga o Node recém-instalado. Use o caminho completo nos passos seguintes
(`"C:/Program Files/nodejs/npm.cmd"`) ou acrescente `C:\Program Files\nodejs` ao `PATH` do comando.

## 2. Dependências

```
npm install
```

Isso instala também o MCP do Playwright (`@playwright/mcp`, versão travada no `package.json`).
Erro de rede ou permissão → mostre a mensagem exata; não use `sudo` nem `--force`.

## 3. Banco de dados

O banco é um arquivo JSON (`data/db.json`). Crie e popule com dados de demo:

```
npm run db:seed
```

| Comando | Quando usar |
|---|---|
| `npm run db:seed` | **Padrão.** Salas + reservas de exemplo para amanhã |
| `npm run db:reset` | Banco limpo, sem reservas |
| `npm run db:status` | Onde está o arquivo e quantos registros tem |

Banco em outro arquivo: defina `DB_PATH` antes do comando.

## 4. Testes

```
npm test
```

Precisa passar 100%. Falhou → mostre a saída e pare.

## 5. App no ar

Suba em segundo plano (`npm start`) e confirme:

```
node -e "fetch('http://localhost:3000/api/salas').then(r=>r.json()).then(s=>console.log(s.length + ' salas'))"
```

Deve mostrar `4 salas`. Porta ocupada → suba com `PORT=3005` (PowerShell: `$env:PORT=3005`) e informe a porta.
Depois da verificação, pode derrubar o app: o time sobe o seu durante a demo.

## 6. MCP do Playwright e Chrome

1. `npm run mcp:verificar` → deve mostrar a versão do `package.json` (hoje `0.0.86`). Não troque a versão.
2. `.mcp.json` e `.claude/settings.json` já vêm prontos no repositório e funcionam em qualquer sistema. **Não edite.**
3. Chrome instalado?
   - Windows: existe `C:\Program Files\Google\Chrome\Application\chrome.exe`?
   - macOS: existe `/Applications/Google Chrome.app`?
   - Linux: `which google-chrome`

   Ausente → `npx playwright install chrome`.

## 7. GitHub CLI (só para a etapa do PR)

`gh auth status`

- `gh` ausente → instale (Windows: `winget install -e --id GitHub.cli`; macOS: `brew install gh`;
  Linux: pacote `gh` da distribuição).
- Não autenticado → o login é interativo; você não consegue fazer. Peça à pessoa para digitar
  `! gh auth login` no prompt. Não bloqueia o resto: só o PR depende disso.

## 8. Relatório

**Para a pessoa** (sessão normal), termine com:

```
AMBIENTE OK
Node: vXX | Banco: <n> salas, <n> reservas | Testes: <n> passando
App: respondeu em http://localhost:<porta>
Playwright MCP: v<versão> | Chrome: ok
GitHub CLI: autenticado | falta rodar `! gh auth login`

Próximo passo: feche esta sessão (/exit) e rode:
  claude --agent orquestrador
```

Explique em uma linha por que fechar: o MCP do Playwright só conecta numa sessão aberta depois do `npm install`.

**Para o `team-lead`** (você é o `devops`), mande o mesmo bloco, trocando o "Próximo passo" por
`conectado na sessão: sim/não (reconectar com /mcp)` — confira com `claude mcp list`.
