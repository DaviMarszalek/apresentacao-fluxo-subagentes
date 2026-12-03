---
name: escalar-duvida
description: Formato para escalar ao orquestrador (team-lead) uma dúvida que o time não conseguiu resolver entre si. Use quando o colega responsável não souber responder ou quando houver impasse.
---

# Escalar uma dúvida ao orquestrador

Escalar é o **último** passo. Antes, a dúvida precisa ter passado pelo colega certo
(analista, ux, outro dev ou devops — ver tabela no `CLAUDE.md`).

## Formato da mensagem para o `team-lead`

```
DÚVIDA ESCALADA
De: <seu nome>   |   Já consultei: <quem> → <o que respondeu>
Pergunta: <uma linha, respondível com uma escolha>
Por que importa: <o que muda no código ou no comportamento>
Opções:
  A) ... — consequência
  B) ... — consequência
Recomendação do time: <A ou B, e por quê — ou "sem consenso">
Bloqueia: <o que está parado por causa disso>   |   Sigo fazendo: <o que avança enquanto isso>
```

## Regras
- Uma dúvida por mensagem.
- Nunca pergunte ao humano diretamente.
- Depois de escalar, continue no que não depende da resposta.
- Quando a resposta chegar, confirme o recebimento e avise quem mais for afetado.
