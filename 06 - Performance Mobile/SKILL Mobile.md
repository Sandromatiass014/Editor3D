# SKILL — Performance Mobile

Anexar ou copiar para esta pasta a versão completa do arquivo `SKILL.md` fornecido na conversa.

## Regras-chave

- Começar com DPR conservador e ajustar conforme desempenho.
- Usar `frameloop="demand"` na edição e renderização contínua apenas durante simulação.
- Não chamar setState por frame.
- Compartilhar geometrias e materiais.
- Medir draw calls e usar InstancedMesh quando apropriado.
- Limitar sombras e evitar pós-processamento por padrão.
- Testar em dispositivo físico intermediário e básico.
- Limpar listeners, timers e recursos gráficos ao desmontar componentes.
