# Biblioteca de notas do aplicativo

Somente documentos selecionados para consulta dentro do editor 3D devem ficar nesta pasta.

Regra padrão: acesso desativado. Não publicar notas pessoais ou documentos internos sem decisão explícita.

Exemplo de frontmatter:

```yaml
---
title: Guia do Editor
app_access: true
audience: owner
tags: [ajuda, editor]
---
```

Valores planejados para `audience`: `owner`, `room` ou `public`. A autorização final deve ser aplicada no servidor, não confiada apenas ao frontmatter.
