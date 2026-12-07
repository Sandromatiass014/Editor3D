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

## Etapa 3 — confiabilidade e testes

A suíte automatizada é executada com `npm test` usando Vitest e ambiente jsdom. Ela cobre validação e normalização de documentos, recuperação e atualização no localStorage, erros de armazenamento, limite de 5 MB, IDs duplicados, números não finitos, exportação JSON, debounce, limite de 50 estados e o fluxo integrado de edição, salvamento, recuperação, Undo e Redo.

Resultado da última execução: 21 testes aprovados em 6 arquivos.

Durante a auditoria, a importação foi ajustada para reconstruir somente as propriedades permitidas do documento e dos objetos. Propriedades extras agora são descartadas antes de chegar à store. Também foram adicionadas validações de datas e testes para confirmar que documentos inválidos não substituem o mapa atual.

## Parte 4 — desempenho e validação

O viewport 3D passou a ser carregado sob demanda, os vendors foram separados em chunks e os objetos de cena foram memoizados para evitar rerenderizações de objetos não selecionados. Os dados estáticos da geometria da rampa também são reutilizados em vez de recriados a cada renderização.

No build final, o entry principal ficou com 36,86 kB e o chunk `three-react` com 339,23 kB. O aviso acima de 500 kB permanece somente para `three-core`, com 687,75 kB, porque o runtime Three.js é o maior componente da engine; ele não é carregado no entry inicial.

Os 21 testes automatizados continuam aprovados após as otimizações. Este ambiente não possui navegador ou ferramenta de captura visual, portanto os tamanhos 1440×900, 1180×820 e 844×390 não foram testados visualmente aqui.
