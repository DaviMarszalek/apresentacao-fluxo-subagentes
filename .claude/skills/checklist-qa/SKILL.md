---
name: checklist-qa
description: Checklist de QA para testar uma parte entregue por um dev — testes automatizados, critérios de aceite, casos de borda e relato de problemas. Use toda vez que uma tarefa de desenvolvimento for marcada como concluída.
---

# Checklist de QA

## 1. Preparar
- Pasta principal, na branch da funcionalidade (`git branch --show-current`). Os dois devs estão trabalhando nela também.
- `npm test` — se falhar, devolva na hora. Não continue sobre teste vermelho.

## 2. Critérios de aceite
Para cada critério da parte em `docs/especificacao.md`:
- Existe teste automatizado cobrindo? Se não, escreva **um** teste curto em `tests/`. Não escreva teste para o que já está coberto.
- Reproduza pela API (exemplo abaixo) e anote: ✅ ok / ❌ falhou / ❓ critério ambíguo.

```bash
# Subir a branch da funcionalidade na porta 3001 e testar pela API
PORT=3001 npm start
curl -s -X POST localhost:3001/api/reservas -H "Content-Type: application/json" \
  -d '{"salaId":1,"titulo":"Teste","responsavel":"QA","inicio":"2026-12-10T09:00","fim":"2026-12-10T10:00"}'
```

## 3. Casos de borda (confira pela API, sem escrever teste novo se já passar)
- Mesmo horário exato de outra reserva.
- Um horário começando exatamente quando o outro termina.
- Uma reserva "engolindo" outra (começa antes e termina depois).
- Mesma faixa de horário em **salas diferentes** (não pode bloquear).
- Mesmo horário em **dias diferentes** (não pode bloquear).
- Dia sem nenhuma reserva.
- Parâmetros ausentes ou inválidos (data mal formatada, sala inexistente).

Se o comportamento certo de algum caso não estiver na especificação: ❓ e pergunte à `analista`.

## 4. Interface e evidências
Siga a skill `evidencias-playwright`: o ANTES já foi gravado no começo; agora grave só o DEPOIS da parte
e escreva `evidencias/<parte>/relatorio.md`.

## 5. Relatório
Mande ao dev (e copie o `team-lead`):

```
Parte X — APROVADA | REPROVADA
✅ critérios ok: ...
❌ problemas:
  1. Passos: ... | Esperado: ... | Obtido: ...
❓ dúvidas enviadas à analista: ...
🎨 avisos enviados à UX: ...
📸 evidências: evidencias/<parte>/relatorio.md
```

Aprovado → marque a tarefa de teste como concluída.
