# SAT — Protótipo do Sistema de Acompanhamento de Tarefas

Este repositório contém o protótipo navegável do frontend do SAT, sistema de acompanhamento de atividades da DGTI/UERJ. Os dados apresentados são fictícios.

## Requisitos

- Node.js 22.12 ou superior (inclui o npm)
- Acesso à internet durante a instalação das dependências

Confira as versões instaladas:

```bash
node --version
npm --version
```

## Baixar e executar no próprio computador

1. Baixe ou clone o projeto para o computador.
2. Abra um terminal na pasta `prototipo/sat-dgti`.
3. Instale as dependências e inicie o protótipo:

```bash
npm install
npm run dev
```

4. Abra no navegador o endereço exibido no terminal — normalmente:

   http://localhost:5173

Mantenha o terminal aberto enquanto estiver usando o protótipo. Para encerrá-lo, pressione `Ctrl+C`.

## Compartilhar com outras pessoas na mesma rede

Uma pessoa pode iniciar o protótipo e disponibilizá-lo temporariamente aos demais computadores conectados à mesma rede local:

1. No computador que vai hospedar, abra um terminal na pasta `prototipo/sat-dgti`.
2. Execute:

   ```bash
   npm install
   npm run dev -- --host 0.0.0.0
   ```

3. Descubra o endereço IP local do computador que está hospedando:

   - **Windows:** execute `ipconfig` e procure o endereço IPv4 da conexão em uso.
   - **Linux:** execute `hostname -I` e use o endereço da rede local.
   - **macOS:** execute `ipconfig getifaddr en0` (em algumas redes, a interface pode ser outra).

4. Nos outros computadores, conectados à mesma rede, abra no navegador:

   ```text
   http://IP-DO-COMPUTADOR-HOSPEDEIRO:5173
   ```

   Por exemplo: `http://192.168.1.25:5173`.

Se o sistema solicitar, permita conexões de entrada para o Node.js na rede privada ou libere a porta TCP `5173` no firewall. A rede pode bloquear conexões entre dispositivos; nesse caso, solicite apoio à equipe de TI. O computador hospedeiro e o terminal precisam permanecer ligados durante a demonstração.

> Esse modo é destinado a uma demonstração em rede local confiável. Não disponibilize o servidor diretamente na internet nem em redes públicas.

## Funcionalidades do protótipo

- Consulta de atividades com filtros por colaborador, equipe, projeto e período
- Períodos predefinidos e intervalo personalizado
- Indicadores, paginação e visualização da descrição completa
- Acompanhamento demonstrativo das dailies
- Visão geral com atividades recentes

## Limitações

Este é somente um protótipo de frontend. Não possui backend, banco de dados, autenticação ou persistência. Os colaboradores, atividades e registros das dailies são fictícios.

## Comandos para desenvolvimento

Execute na pasta `prototipo/sat-dgti`:

```bash
npm test       # testes das regras de filtro
npm run lint   # análise estática
npm run build  # compilação para produção
```
