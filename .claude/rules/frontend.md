---
paths:
  - "**/public/**"
---

# Padrões de frontend (HTML + CSS + JS puro)

## Sem framework, sem build
- Nada de React, bundler ou biblioteca de UI. O arquivo `public/app.js` roda direto no navegador.
- Funcionalidade nova grande pode ganhar seu próprio arquivo em `public/` (ex.: `agenda.js`),
  incluído no `index.html` depois do `app.js`.

## Segurança
- **Todo texto vindo do usuário ou da API passa por `escapar()`** antes de entrar em `innerHTML`.
  Título e responsável da reserva são texto livre — sem escapar, vira XSS.
- Prefira `textContent` quando estiver escrevendo texto puro.

## Organização do JS
- `const el...` no topo para elementos do DOM (`elReservas`, `elForm`).
- Funções `renderizar...` só desenham a partir dos dados recebidos; não fazem fetch.
- Funções `carregar...` fazem fetch e chamam o render.
- Toda chamada à API passa pela função `api()` (ela já trata erro e devolve a mensagem do backend).
- Erro de API aparece para o usuário em `#mensagem` com classe `erro`; nunca só no console.

## HTML
- Semântico: `section`, `article`, `table` para dados tabulares, `label` envolvendo o campo.
- Todo campo tem `label` visível. Elementos que mudam de conteúdo para avisar o usuário têm `role="status"`.
- `id` em kebab-case (`form-reserva`), usado só para o JS achar o elemento.

## CSS
- Use as variáveis de `:root` em `style.css` (`--destaque`, `--erro`, `--borda`...). Não invente cor solta.
- Classes em kebab-case, descrevendo o que é (`grade-salas`, `horario-ocupado`), não como parece (`caixa-vermelha`).
- Precisa funcionar em 360px de largura.

## Texto na tela
- Datas `DD/MM/AAAA`, horários `HH:MM` (24h).
- Textos de interface vêm da UX. Se não recebeu o texto, pergunte à `ux` antes de inventar.
