# Segurança

- Nunca colocar tokens do GitHub ou segredos Supabase no código frontend.
- Utilizar Supabase Edge Functions para chamadas que precisem de segredos.
- Aplicar RLS nas tabelas.
- Validar no servidor a participação e as permissões de cada sala.
- Código de sala não é, sozinho, uma autorização.
- Validar tamanho, formato e conteúdo dos JSON importados.
- Renderizar Markdown sem executar HTML ou JavaScript arbitrário.
- A biblioteca interna só disponibiliza arquivos explicitamente autorizados.
