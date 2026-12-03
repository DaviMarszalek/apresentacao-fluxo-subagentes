# Contexto do produto — Reserva de Salas

## Para quem é

Colaboradores de uma empresa de médio porte que dividem quatro salas de reunião.
Hoje as reservas são feitas numa planilha compartilhada, e é comum duas equipes
aparecerem na mesma sala no mesmo horário.

## O que já existe

- Ver as salas disponíveis (nome, capacidade, recursos).
- Criar uma reserva informando sala, título, responsável, data, início e fim.
- Ver a lista de todas as reservas.

Validações que já existem:
- Todos os campos são obrigatórios.
- O fim precisa ser depois do início.
- A reserva começa e termina no mesmo dia.
- A sala precisa existir.

## O que ainda NÃO existe

- Nada impede duas reservas da mesma sala em horários que se sobrepõem.
- Não há como ver, de forma rápida, como está o dia de uma sala.

## Princípios

- Simples acima de tudo: quem reserva quer resolver em menos de 30 segundos.
- Mensagens de erro devem dizer o que fazer, não só o que deu errado.
- Sem login nesta versão: o responsável é um campo de texto livre.
