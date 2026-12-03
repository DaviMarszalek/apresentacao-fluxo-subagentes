---
name: contrato-de-arquivo
description: Protocolo para dois devs trabalharem juntos na mesma branch e na mesma pasta — combinar quem mexe em quê antes de codar, avisar antes de editar um arquivo compartilhado e commitar sem levar o trabalho do outro. Use sempre que outro dev estiver trabalhando na mesma funcionalidade.
---

# Dois devs, uma branch

Vocês estão na mesma pasta, na mesma branch. Isso é ótimo para integrar (não existe merge no fim),
mas tem um risco real: **se os dois editarem o mesmo arquivo ao mesmo tempo, um apaga o trabalho do outro.**
Este protocolo é a conversa que evita isso. Toda a conversa é por mensagem direta, pelo nome do colega.

## 1. Antes de codar: o contrato

**Mapear (cada dev, sozinho)** — mande ao outro dev:
- os arquivos que você vai tocar;
- em cada um, as funções ou seções que vai **criar**, **alterar** ou só **ler**;
- funções que você precisa e que o outro talvez também precise.

**Combinar (os dois, por mensagem)**:
- **Dono de cada trecho compartilhado.** Só o dono edita aquele trecho; o outro só chama.
- **Função que os dois precisam:** quem escreve, assinatura exata (nome, parâmetros, retorno) e o que garante.
  Quem escreve faz isso **primeiro**, para o outro já poder usar.
- **Onde cada um adiciona código novo** — regiões separadas do arquivo
  (ex.: um na seção "Consultas", outro em "Criação e validações").
- **Arquivos só seus:** cada um cria o próprio arquivo de teste (`tests/<parte>.test.js`) e,
  se fizer sentido, o próprio arquivo de front (`public/<parte>.js`). Menos arquivo compartilhado, menos espera.
- **`module.exports`** e rotas novas: combinem quem adiciona o quê.

Se não chegarem a um acordo em duas trocas de mensagem, escalem ao `team-lead`.

**Registrar** em `docs/contratos/<funcionalidade>.md`:

```markdown
# Contrato — <funcionalidade>

| Arquivo | Trecho | Dono | O outro |
|---|---|---|---|
| src/services/reservas.service.js | seção Consultas | dev-b | só chama |

## Funções compartilhadas
- `nomeDaFuncao(param1, param2)` → retorno. Garante: ... Escrita por: ... (primeiro)

## Arquivos só de um dev
- dev-a: tests/conflito.test.js
- dev-b: tests/agenda.test.js, public/agenda.js
```

Os dois confirmam ("contrato ok") e só então começam.

## 2. Durante: avisar antes de editar arquivo compartilhado

Arquivo que **só você** usa: edite à vontade.
Arquivo **compartilhado** (está na tabela do contrato com os dois): siga sempre esta troca:

1. Você → outro dev: `EDITANDO src/services/reservas.service.js (seção Consultas)`
2. Espere a resposta `ok`. Se ele estiver editando o mesmo arquivo, ele responde `aguarde` e avisa quando liberar.
3. **Leia o arquivo de novo** (ele pode ter mudado) e faça edições **pequenas e pontuais** —
   substituir trechos, nunca reescrever o arquivo inteiro.
4. Rode `npm test`.
5. Você → outro dev: `LIBERADO src/services/reservas.service.js`

Enquanto espera um `ok`, avance em outro arquivo seu.

## 3. Código sempre rodando

A pasta é uma só: o outro dev e o QA usam o mesmo código que você está editando.
- Não deixe um arquivo compartilhado quebrado entre uma edição e outra.
- `npm test` falhando **na parte do outro**? Avise ele por mensagem. Não corrija o trecho dele.

## 4. Commits sem levar o trabalho do outro

- Adicione **só os arquivos que você mudou**, pelo caminho: `git add src/services/reservas.service.js tests/agenda.test.js`
- **Nunca** use `git add .`, `git add -A` ou `git commit -a`.
- Arquivo compartilhado: commite logo depois do seu `LIBERADO`, antes de o outro voltar a editar.
  Se o `git diff` daquele arquivo mostrar mudanças do outro que ainda não foram commitadas, combine:
  `COMMIT CONJUNTO reservas.service.js?` → um dos dois commita o arquivo com as duas mudanças e avisa.
- Mensagem no padrão de `.claude/rules/geral.md`.

## 5. Quando o QA vai gravar

O QA avisa antes de gravar evidências na pasta principal. Durante a gravação (alguns minutos),
**não edite `public/`** — o navegador recarrega os arquivos do disco. Backend e testes podem continuar.
Responda `ok, fora do public/` e avise se precisar muito editar.

## 6. Mudou o combinado?

Avise o outro dev **antes** de mudar e atualize o arquivo do contrato.
