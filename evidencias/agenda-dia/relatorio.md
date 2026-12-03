# Evidências — Parte B (agenda do dia)
ANTES: main @ f51c2d8 · DEPOIS: feat/conflito-e-agenda @ cdc8838
Vídeos: [antes](../antes/video.webm) · [depois](depois/video.webm)

| Passo | Antes | Depois | Resultado |
|---|---|---|---|
| Abrir agenda da Guaíba em 10/12 | ![](../antes/b1-agenda.png) | ![](depois/b1-agenda.png) | antes: tela sem agenda; agora lista só o dia, em ordem (09:00, 14:00, 16:00), título/responsável com HTML aparecem como texto |
| Sala sem reservas no dia (Jacuí) | n/a | ![](depois/b2-dia-vazio.png) | mostra "Sala livre o dia todo..." |

Critérios: B1 ok · B2 ok · B3 ok (API 404 "Sala 99 não encontrada."). Extra: sem data ou formato errado → 400.
Pendências (não bloqueiam): a agenda não recarrega sozinha após reservar pelo formulário; data inexistente como 2026-13-45 retorna 200 com lista vazia.
Console: só 404 de favicon.ico.
