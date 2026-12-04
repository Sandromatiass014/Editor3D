# Editor3D — Etapa 2: Salvamento e Histórico

## Persistência local

O projeto atual mantém um documento serializável no `localStorage` do navegador usando a chave `editor3d.map-document.v1`.

O documento possui:

- `schemaVersion`
- `id`
- `name`
- `createdAt`
- `updatedAt`
- `objects`

A seleção, a ferramenta ativa, a câmera e referências Three.js não são persistidas.

As alterações da cena são salvas automaticamente após um pequeno debounce. O topo do editor informa se o projeto está salvo, possui alterações pendentes ou encontrou um erro de armazenamento.

## JSON

O menu **Arquivo** permite:

- Criar um novo projeto.
- Abrir/importar um projeto JSON.
- Salvar imediatamente.
- Exportar a cena atual como `.json`.

A importação valida a versão do documento, o nome, os IDs, os tipos de objeto, vetores, cores e propriedades booleanas. Arquivos maiores que 5 MB são recusados. O conteúdo importado é tratado somente como dados; nenhum código do arquivo é executado.

## Histórico

O histórico fica separado da store principal e mantém até 50 estados da cena. Cada criação, duplicação, exclusão, alteração de cor, propriedade física ou transformação concluída gera uma operação. Um arrasto completo do gizmo é persistido somente ao terminar a transformação.

- `Ctrl/Cmd + Z`: desfazer.
- `Ctrl/Cmd + Y`: refazer.
- `Ctrl/Cmd + Shift + Z`: refazer em navegadores que usam esse atalho.

O nome do projeto não ocupa operações do histórico.
