---
paths:
  - "**/src/**/*.js"
---

# Padrões de backend (Node + Express)

## Camadas
| Camada | Pasta | Pode | Não pode |
|---|---|---|---|
| Rotas | `src/routes/` | Ler `req`, chamar service, responder | Regra de negócio, acessar `store` |
| Services | `src/services/` | Regra de negócio, validação, chamar `store` e outros services | Conhecer `req`/`res`, status HTTP |
| Store | `src/store.js` | Ler e gravar o JSON | Regra de negócio |

Rota com `if` de regra de negócio está no lugar errado.

## Rotas
- Uma linha de lógica por rota sempre que possível: extrair dados → chamar service → responder.
- Comentário acima de cada rota: método, caminho e formato do corpo/parâmetros.
- REST: substantivos no plural (`/reservas`, `/salas/:id/agenda`), filtros por query string (`?data=AAAA-MM-DD`).
- Status: `200` consulta, `201` criação, `400` validação, `404` não encontrado, `409` **conflito com estado existente** (ex.: horário ocupado).

## Erros
- Services lançam erros de `src/erros.js`; quem decide o status é o erro, não a rota.
- Precisa de um status novo (ex.: 409)? Crie a classe em `src/erros.js` seguindo o padrão das existentes.
- Mensagem de erro em português, para o usuário final, dizendo o que fazer:
  - Ruim: `"Conflito."`
  - Bom: `"A Sala Guaíba já está reservada das 09:00 às 10:00. Escolha outro horário."`
- Nunca devolva stack trace ou mensagem interna ao cliente (o handler de `server.js` já cuida do 500).

## Validação
- Valide na entrada do service, antes de tocar no `store`.
- Ordem: campos obrigatórios → formato → regras entre campos → regras contra dados existentes.
- Reaproveite `FORMATO_DATA_HORA` e as validações que já existem; não duplique regex.

## Datas e horários
- Sempre texto local `AAAA-MM-DDTHH:MM`. Não use `new Date()` para comparar horários de reserva:
  comparação de strings no mesmo formato já é correta e evita problema de fuso.
- Data sozinha: `AAAA-MM-DD`. Extraia com `inicio.slice(0, 10)`.

## Store
- Leia uma vez por operação (`store.ler()`), altere, grave uma vez (`store.salvar(db)`).
- Consultas devolvem cópias ou listas novas (`slice`, `filter`, `map`), nunca o array do banco para ser alterado fora.
