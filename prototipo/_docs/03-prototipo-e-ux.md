# Protótipo e UX

A interface adota fundo cinza claro, azul institucional provisório, tipografia legível e componentes compactos. A consulta de atividades é a tela inicial e mantém o fluxo curto de filtro e leitura.

Os colaboradores e projetos são apresentados em controles simples. Detalhes da descrição ficam disponíveis em uma janela modal sem abandonar a consulta.

## Identidade visual e referências

O cabeçalho e o ícone da aba usam o arquivo [logo_uerj_cor.png](../sat-dgti/public/logo_uerj_cor.png). A identificação da DGTI é textual. O gradiente azul do cabeçalho e o azul-marinho do rodapé foram adaptados do frontend do SIEXT, com ajuste no gradiente para preservar o contraste dos rótulos brancos.

O frontend do SFS serviu de referência para a densidade das tabelas e a apresentação de consultas sem resultados. Esses padrões foram adaptados aos componentes Material UI do SAT.

## Mudanças nas telas

- **Navegação e responsividade.** Os rótulos do menu continuam visíveis em telas estreitas. O menu, os campos de data e os indicadores podem quebrar de linha. As tabelas das três páginas são compactas e têm rolagem horizontal em regiões que recebem foco pelo teclado.
- **Consulta de atividades.** A ação **Ver detalhes** fica junto à descrição. A janela de detalhes tem um botão **Fechar**.
- **Dailies.** Os totais de presenças, ausências e justificativas e o percentual de participação aparecem antes dos registros por data.
- **Consultas sem resultados.** Atividades e dailies exibem uma orientação para ajustar a busca. O botão **Limpar filtros** aparece quando há filtros a redefinir.

## Verificação

Após os ajustes inspirados no SFS, os dois testes existentes passaram. O lint manteve dois avisos sobre atualização de estado em efeitos, e o build compilou com o aviso de tamanho do JavaScript. A conferência visual em desktop e celular e a navegação por teclado no navegador permanecem pendentes.
