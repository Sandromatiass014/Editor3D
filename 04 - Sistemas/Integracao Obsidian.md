# Integração Obsidian

## Objetivo

Usar o Obsidian como ambiente de documentação e permitir que o aplicativo consulte uma biblioteca de notas selecionadas.

## Fluxo de desenvolvimento

Obsidian → Git → GitHub. O Bolt e o VS Code trabalham no mesmo repositório.

## Fluxo de leitura dentro do aplicativo

PWA → Supabase Edge Function → GitHub Contents API → arquivos autorizados em `docs/09 - Biblioteca do Aplicativo/` ou pasta de publicação definida.

## Regras

- Começar com leitura apenas.
- Não expor token do GitHub no frontend.
- Usar lista de caminhos permitidos.
- Verificar autenticação e autorização no servidor.
- Metadados `app_access` e `audience` são necessários.
- Arquivo sem autorização explícita não deve ser entregue.
- Sanitizar/renderizar Markdown com segurança.
