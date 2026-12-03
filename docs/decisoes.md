# Registro de decisões

Uma linha por decisão. Formato: `- [quem] decisão — motivo`

- [analista] Reserva que termina às 10:00 NÃO conflita com outra que começa às 10:00 (fim exclusivo); decisão do humano via team-lead — permite reuniões seguidas na mesma sala.
- [analista] D2–D5 seguem as recomendações da especificação (API exige `data`; passado permitido; agenda só com ocupados; mesma pessoa em 2 salas permitida), como pendência de PR — decisão do team-lead.
- [ux] Conflito de horário mostra o nome da sala e a faixa ocupada ("A Sala X já está reservada das 09:00 às 10:00. Escolha outro horário ou outra sala.") — a pessoa precisa saber o que fazer, não só que houve erro.
- [ux] Agenda do dia fica em uma seção própria com seleção de sala e data, lista em ordem cronológica — escolher horário livre precisa caber em uma tela de 360px sem rolar muito.
- [ux] Erro de reserva e erro da agenda ficam em elementos `role="status"` separados — evita que a mensagem de uma área apague a da outra.
- [ux] Ao dar erro, o formulário de reserva mantém os dados digitados — refazer o formulário inteiro tira o usuário do fluxo de 30 segundos.
