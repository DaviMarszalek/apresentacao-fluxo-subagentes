# Padrões gerais de código

Valem para qualquer arquivo do projeto.

## Idioma e nomes
- Código, comentários, mensagens de erro e commits em **português**.
- Nomes descritivos, sem abreviação: `reservasDaSala`, não `rs` ou `resSala`.
- Funções com verbo no infinitivo: `listarReservas`, `validarConflito`, `buscarSala`.
- Booleanos como pergunta: `estaOcupada`, `temConflito`.
- Constantes de módulo em `MAIUSCULAS_COM_UNDERLINE`.
- Arquivos em `kebab-case` ou `nome.camada.js` (`reservas.service.js`, `api.routes.js`).

## Funções
- Uma função faz uma coisa. Passou de ~30 linhas, quebre.
- No máximo 3 parâmetros; acima disso, receba um objeto e desestruture.
- Prefira retorno antecipado (`if (...) return`/`throw`) a `if` aninhado.
- Sem efeitos escondidos: função de consulta não grava; função que grava diz isso no nome (`criar`, `salvar`, `remover`).

## Comentários
- Comente o **porquê**, não o quê. O código já diz o quê.
- Toda função exportada tem um comentário de uma linha dizendo o que entrega.
- Regra de negócio não óbvia cita a origem: `// Regra: ver docs/especificacao.md, Parte A, critério 3`.
- `// PENDENTE: <dúvida>` marca ponto aguardando resposta escalada. Não pode ir para o PR.

## Dependências
- **Não adicione dependências** sem aprovação do `team-lead`. Node tem quase tudo (`node:test`, `fetch`, `structuredClone`).

## Estilo
- 2 espaços, aspas simples, ponto e vírgula, `const` por padrão (`let` só quando reatribui, nunca `var`).
- CommonJS (`require` / `module.exports`) no backend, como o resto do projeto.
- `module.exports` sempre no fim do arquivo, em ordem alfabética.

## Commits
Formato: `tipo(escopo): descrição no imperativo`, em português, até 72 caracteres.
- Tipos: `feat`, `fix`, `test`, `refactor`, `docs`, `chore`.
- Exemplos: `feat(reservas): bloqueia reserva em horário ocupado`, `test(agenda): cobre dia sem reservas`.
- Um commit = uma mudança coerente. Testes da funcionalidade vão no mesmo commit ou no seguinte.

## Definição de pronto
Uma tarefa de código só está pronta quando:
1. `npm test` passa.
2. Todos os critérios de aceite da parte têm teste.
3. Não há `PENDENTE`, `console.log` de depuração nem código comentado.
4. Os padrões das rules de backend, frontend e testes foram seguidos.
