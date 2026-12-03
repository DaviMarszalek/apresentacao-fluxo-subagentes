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
- Existe teste automatizado cobrindo? Se não, escreva em `tests/`.
- Reproduza pela API (exemplo abaixo) e anote: ✅ ok / ❌ falhou / ❓ critério ambíguo.

```bash
# Subir a branch da funcionalidade na porta 3001 e testar pela API
PORT=3001 npm start
curl -s -X POST localhost:3001/api/reservas -H "Content-Type: application/json" \
  -d '{"salaId":1,"titulo":"Teste","responsavel":"QA","inicio":"2026-12-10T09:00","fim":"2026-12-10T10:00"}'
```

## 3. Casos de borda (para reservas e horários)
- Mesmo horário exato de outra reserva.
- Um horário começando exatamente quando o outro termina.
- Uma reserva "engolindo" outra (começa antes e termina depois).
- Mesma faixa de horário em **salas diferentes** (não pode bloquear).
- Mesmo horário em **dias diferentes** (não pode bloquear).
- Dia sem nenhuma reserva.
- Parâmetros ausentes ou inválidos (data mal formatada, sala inexistente).

Se o comportamento certo de algum caso não estiver na especificação: ❓ e pergunte à `analista`.

## 4. Interface e evidências
Siga a skill `evidencias-playwright`:
- roteiro em `evidencias/<parte>/roteiro.md`;
- avise os devs antes de gravar (eles evitam editar `public/` durante a gravação);
- execução ANTES (`.worktrees/antes`, porta 3000) e DEPOIS (pasta principal, porta 3001), com print de cada passo e vídeo de cada execução;
- `evidencias/<parte>/relatorio.md` com a tabela antes × depois.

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
