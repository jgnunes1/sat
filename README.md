# SAT — Sistema de Acompanhamento de Tarefas

Protótipo de frontend para consulta de atividades e acompanhamento das dailies das equipes de desenvolvimento da DGTI/UERJ. A interface é demonstrativa e utiliza exclusivamente dados fictícios.

## Executar o protótipo

### No próprio computador

Pré-requisito: Node.js 22.12 ou superior.

Na raiz deste repositório, execute:

```bash
cd prototipo/sat-dgti
npm install
npm run dev
```

Abra no navegador o endereço informado pelo Vite, geralmente http://localhost:5173. Mantenha o terminal aberto durante o uso; `Ctrl+C` encerra o servidor.

### Compartilhar em uma rede local

No computador que vai hospedar a demonstração, dentro de `prototipo/sat-dgti`, execute:

```bash
npm install
npm run dev -- --host 0.0.0.0
```

Consulte o IP local do computador anfitrião (`ipconfig` no Windows ou `hostname -I` no Linux) e, nos outros computadores conectados à mesma rede, abra `http://IP-DO-COMPUTADOR:5173` — por exemplo, `http://192.168.1.25:5173`.

O anfitrião deve permanecer ligado com o servidor em execução. Se necessário, permita o acesso do Node.js na rede privada ou peça à equipe de TI para verificar o firewall. Esse compartilhamento é para demonstração em rede local confiável; não exponha o servidor à internet.

Consulte o [README do protótipo](./prototipo/sat-dgti/README.md) para mais detalhes sobre requisitos, funcionalidades e comandos.

## Escopo atual

- Consulta de atividades com filtros por colaborador, equipe, projeto e período
- Histórico e detalhes das atividades
- Acompanhamento demonstrativo das dailies
- Visão geral com indicadores e atividades recentes

Não há backend, banco de dados, autenticação ou persistência nesta etapa.

## Documentação

Os documentos do projeto estão em [`prototipo/_docs`](./prototipo/_docs), seguindo o padrão documental da UERJ.

Para a proposta de arquitetura e API do backend Spring Boot, consulte [07-proposta-backend-spring-boot.md](./prototipo/_docs/07-proposta-backend-spring-boot.md).

O DDL inicial PostgreSQL está em [sat_ddl_postgresql_inicial.sql](./prototipo/_docs/outros/sat_ddl_postgresql_inicial.sql); valide as premissas e a homologação da DGTI antes de executá-lo em ambientes compartilhados.
