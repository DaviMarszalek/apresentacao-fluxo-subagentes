---
name: revisao-ux
description: Checklist de UX para responder dúvidas de interface e revisar telas — mensagens, estados vazios, feedback e clareza. Use ao responder perguntas de tela dos devs ou ao revisar a interface antes do PR.
---

# Revisão de UX

## Ao responder uma dúvida
Responda sempre com algo implementável:
- **Texto exato** (copie e cole), não "algo como".
- **Onde** aparece (perto de qual campo/elemento).
- **Quando** aparece e **quando some**.
- O que acontece com os dados que a pessoa já digitou (nunca apague o formulário num erro).

## Checklist de tela
- [ ] **Erro diz o que fazer.** Ruim: "Conflito de horário." Bom: "A Sala Guaíba já está reservada das 09:00 às 10:00. Escolha outro horário ou outra sala."
- [ ] **Estado vazio** tem texto útil (ex.: "Nenhuma reserva neste dia — a sala está livre o dia todo.").
- [ ] **Feedback de sucesso** visível e curto.
- [ ] **Horários** sempre no formato 24h `HH:MM`; datas `DD/MM/AAAA` na tela.
- [ ] **Ordem** cronológica em qualquer lista de horários.
- [ ] **Dá para entender sem explicação?** Se precisa de legenda, simplifique.
- [ ] **Tela pequena**: nada quebra com 360px de largura.
- [ ] **Consistência** com o que já existe em `public/style.css` (cores, espaçamentos, cartões).

## Classificação
- **Necessário**: impede o uso ou confunde a ponto de gerar erro → bloqueia o PR.
- **Desejável**: melhora, mas o uso já funciona → vira pendência.
