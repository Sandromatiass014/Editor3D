# Sistema: Multiplayer

## Arquitetura planejada

- Supabase Auth anônimo para identidade inicial.
- Presence para presença e estado dos participantes, não para posição por frame.
- Broadcast para eventos de objetos e atualizações temporárias de movimento.
- PostgreSQL para mapas persistentes e metadados das salas.
- Reconexão e recuperação do estado inicial.
- Validação de permissões e participação no servidor.

Definir posteriormente frequência de atualização, ordenação de eventos, deduplicação e resolução de conflitos.
