---
name: configurar-ambiente
description: Configura a máquina do zero para rodar o projeto — verifica/instala o Node, instala dependências, sobe e popula o banco, prepara o navegador do Playwright e confirma que o app responde. Use na primeira vez no projeto, em máquina nova, ou quando o ambiente quebrar.
---

# Configurar o ambiente

Objetivo: sair de "acabei de clonar" para "app rodando com dados de demo e navegador pronto para o QA".
Execute os passos **em ordem** e pare no primeiro que falhar, informando o erro ao `team-lead`.

Detecte o sistema antes de começar (`node -p process.platform` se o Node existir; senão `uname` ou `$env:OS`).
Onde os comandos mudarem, use a coluna do sistema detectado.

## 1. Node.js

Versão mínima: **20** (recomendada: a do `.nvmrc`, 22).

```
node -v
```

Se não existir ou for menor que 20:

| Sistema | Como instalar |
|---|---|
| Windows | `winget install OpenJS.NodeJS.LTS` (depois, abrir um terminal novo) |
| macOS | `brew install node@22` ou `nvm install` (lê o `.nvmrc`) |
| Linux | `nvm install` (lê o `.nvmrc`); sem nvm: instalar o nvm primeiro pelo script oficial |

**Instalar software na máquina é decisão do humano.** Não instale por conta própria:
escale ao `team-lead` dizendo a versão encontrada e o comando sugerido, e espere a autorização.

## 2. Dependências

```
npm install
```

Erro de rede ou de permissão → reporte a mensagem exata; não tente `sudo` nem `--force`.

## 3. Banco de dados

O banco é um arquivo JSON (`data/db.json`), criado automaticamente. "Subir o banco" aqui é criar e popular:

| Comando | Quando usar |
|---|---|
| `npm run db:seed` | **Padrão.** Salas + reservas de exemplo para amanhã (horários encostados e intervalos livres para testar conflito e agenda) |
| `npm run db:reset` | Banco limpo, sem reservas |
| `npm run db:status` | Conferir onde está o arquivo e quantos registros tem |

Banco em outro arquivo (ex.: testes isolados): defina `DB_PATH` antes do comando
(Linux/macOS: `DB_PATH=data/dev-a.json npm run db:seed` · PowerShell: `$env:DB_PATH="data/dev-a.json"; npm run db:seed`).

## 4. Testes

```
npm test
```

Precisa passar 100% antes de qualquer pessoa começar a trabalhar.

## 5. Subir o app e verificar

Suba em segundo plano e confirme que responde:

```
npm start
```

Verificação (em outro comando): `GET http://localhost:3000/api/salas` deve devolver 4 salas.
Use `node -e "fetch('http://localhost:3000/api/salas').then(r=>r.json()).then(s=>console.log(s.length + ' salas'))"`
(funciona em qualquer sistema, sem curl).

Porta ocupada → use `PORT=3005` (ou `$env:PORT=3005`) e informe a porta usada.

Alternativa com Docker (se o humano preferir): `docker compose up -d --build` e a mesma verificação.

## 6. MCP do Playwright (navegador do QA)

O QA testa pela interface com o servidor MCP `playwright`. Ele é **dependência do projeto**
(`@playwright/mcp` em `devDependencies`, versão travada), então o `npm install` do passo 2 já instalou.
O `.mcp.json` roda a cópia local (`npx --no -- playwright-mcp`): nada é baixado na hora da demo.

### 6.1 Pacote instalado
```
npm run mcp:verificar
```
Deve mostrar `Version 0.0.86` (ou a versão do `package.json`).
Se falhar: `npm install` de novo e repita. **Não** troque para `@latest` nem atualize a versão sem o `team-lead`.

### 6.2 Configuração do projeto
Confira que existem:
- `.mcp.json` na raiz, com o servidor `playwright`;
- `"enabledMcpjsonServers": ["playwright"]` em `.claude/settings.json`.

Se um dos dois faltar, avise o `team-lead` — são arquivos de configuração do humano, não edite sem autorização.

### 6.3 Chrome
O MCP usa o Google Chrome instalado na máquina.
- Windows: existe `C:\Program Files\Google\Chrome\Application\chrome.exe`?
- macOS: existe `/Applications/Google Chrome.app`?
- Linux: `which google-chrome`

Sem Chrome → escale ao `team-lead` sugerindo `npx playwright install chrome` (instala software na máquina: precisa de autorização).

### 6.4 Conexão na sessão
```
claude mcp list
```
`playwright` deve aparecer como conectado.

Atenção: o Claude Code conecta os servidores MCP **quando a sessão abre**. Se o pacote só foi instalado agora,
a sessão atual não vê o MCP. Nesse caso, avise o `team-lead`:
> "MCP do Playwright instalado, mas a sessão precisa reconectar: rode `/mcp` e reconecte o `playwright`."

### 6.5 Teste de fumaça (opcional, recomendado antes da demo)
Peça ao `qa` para abrir `http://localhost:3000`, tirar um print em `evidencias/_tmp/fumaca.png`,
gravar 3 segundos de vídeo e fechar o navegador. Confirme que os dois arquivos existem e apague-os.

## 7. Relatório

Mande ao `team-lead`:

```
AMBIENTE OK
Node: vXX | npm: vXX | Sistema: ...
Banco: <arquivo> (<n> salas, <n> reservas)
App: http://localhost:<porta> respondendo
Testes: <n> passando
Playwright MCP: v<versão> instalado | conectado na sessão: sim/não (reconectar com /mcp) | Chrome: ok/ausente
```
