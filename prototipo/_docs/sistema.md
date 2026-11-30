# PROJETO SAT – SISTEMA DE ACOMPANHAMENTO DE TAREFAS – DGTI/UERJ

## 1. Contextualização

Atue como arquiteto de software, desenvolvedor full stack sênior e especialista em UX/UI para sistemas institucionais.

Vamos iniciar o desenvolvimento de um sistema interno destinado ao acompanhamento das atividades das equipes de desenvolvimento de software da Diretoria Geral de Tecnologia da Informação (DGTI) da Universidade do Estado do Rio de Janeiro (UERJ).

O nome provisório do projeto será SAT – Sistema de Acompanhamento de Tarefas.

O sistema deverá permitir que coordenadores e colaboradores consultem as atividades realizadas pelas equipes de desenvolvimento, utilizando filtros simples e objetivos, além de possibilitar o acompanhamento da participação nas reuniões diárias (dailies).

O projeto será desenvolvido de forma incremental, com validação das funcionalidades junto aos responsáveis antes de avançar para novas etapas.

## 2. Princípio fundamental

O sistema NÃO deverá ser uma ferramenta de gerenciamento de projetos semelhante ao Trello, Jira ou Redmine.

Seu objetivo inicial é funcionar como um visualizador de atividades e histórico de tarefas.

A experiência de utilização deverá seguir o princípio:

**ABRIU, FILTROU, VISUALIZOU.**

Priorizar simplicidade, clareza, facilidade de navegação e rapidez na obtenção das informações.

Evitar funcionalidades desnecessárias, excesso de componentes visuais e complexidade arquitetural prematura.

## 3. Escopo da primeira etapa

Nesta primeira etapa, desenvolver exclusivamente um protótipo funcional e navegável do frontend.

Não implementar:

- Backend funcional;
- Banco de dados;
- Autenticação e autorização;
- Cadastro de usuários;
- Integração com sistemas externos;
- Cadastro ou edição de tarefas;
- Registro efetivo de presença;
- Infraestrutura de produção.

Todas as informações deverão ser fornecidas por dados simulados (mock data).

A estrutura deverá permitir a futura substituição dos dados simulados por chamadas a uma API REST, sem necessidade de grandes alterações nos componentes da interface.

## 4. Tecnologias

### Frontend

- React;
- TypeScript;
- Vite;
- React Router;
- Material UI, preferencialmente;
- ESLint;
- Prettier;
- Lucide React, caso necessário para os ícones.

Utilizar versões estáveis e compatíveis das dependências.

Evitar bibliotecas redundantes e dependências desnecessárias.

### Backend – etapa futura

- Java 21;
- Spring Boot;
- Spring Web;
- Spring Data JPA;
- Bean Validation;
- API REST;
- OpenAPI/Swagger;
- Maven.

O backend não deverá ser implementado nesta etapa. Apenas considerar sua futura integração durante a organização do frontend.

O banco de dados será definido posteriormente.

## 5. Pesquisa e referências de interface

Antes da implementação, analisar padrões de interface utilizados em:

- Visualizadores de atividades;
- Históricos de tarefas;
- Relatórios gerenciais;
- Sistemas de acompanhamento de equipes;
- Interfaces de consulta e filtragem;
- Relatórios de participação em reuniões.

Podem ser utilizadas como referências as interfaces de consulta do GitHub, GitLab, Redmine e outros sistemas corporativos.

Não reproduzir quadros Kanban ou estruturas complexas de gerenciamento de projetos.

Registrar resumidamente as referências consultadas e as decisões de UX/UI adotadas.

Não inventar referências caso não exista acesso à internet.

## 6. Identidade visual

Desenvolver uma interface institucional, moderna, clean e minimalista.

Diretrizes:

- Fundo branco ou cinza muito claro;
- Azul institucional como cor predominante, inicialmente provisória;
- Tipografia legível;
- Ícones discretos;
- Espaçamento adequado entre os elementos;
- Tabelas organizadas;
- Indicadores objetivos;
- Poucas cores de destaque;
- Navegação simples;
- Interface responsiva;
- Acessibilidade e contraste adequado.

Evitar gradientes excessivos, animações desnecessárias, sombras exageradas e elementos meramente decorativos.

Não inventar logotipos oficiais da UERJ. Utilizar identificação textual provisória até que sejam fornecidos os recursos institucionais.

## 7. Estrutura de navegação

Criar um cabeçalho institucional contendo:

- Identificação do sistema;
- Identificação da DGTI/UERJ;
- Menu de navegação.

Disponibilizar três opções principais:

1. Visão geral;
2. Consulta de atividades;
3. Acompanhamento das dailies.

A consulta de atividades deverá ser a página inicial, por representar a principal finalidade do sistema.

A visão geral deverá ser complementar, sem criar etapas adicionais para acessar as informações.

## 8. Tela de consulta de atividades

Esta será a principal tela do sistema.

### Filtros

Disponibilizar filtros por:

- Colaborador;
- Equipe;
- Projeto;
- Período.

O filtro de período deverá oferecer:

- Hoje;
- Esta semana;
- Semana anterior;
- Este mês;
- Mês anterior;
- Período personalizado.

Para períodos personalizados, disponibilizar campos de data inicial e data final.

Permitir a combinação dos filtros.

Disponibilizar opção para limpar todos os filtros.

### Resultado da consulta

Apresentar uma tabela contendo:

- Data da atividade;
- Nome do colaborador;
- Equipe;
- Projeto ou sistema;
- Descrição resumida da atividade;
- Situação, quando informada.

Permitir ordenação por data e paginação quando necessário.

A descrição da atividade deverá poder ser visualizada integralmente por meio de uma expansão da linha ou janela de detalhes.

### Indicadores

Exibir de forma discreta:

- Total de registros encontrados;
- Quantidade de atividades concluídas, quando houver essa informação;
- Quantidade de atividades em andamento, quando houver essa informação.

Os indicadores deverão acompanhar os filtros aplicados.

Não utilizar esses números como indicadores automáticos de produtividade individual.

## 9. Histórico individual do colaborador

Permitir consultar o histórico de atividades de determinado colaborador.

Apresentar:

- Nome;
- Equipe;
- Período selecionado;
- Projetos relacionados;
- Histórico cronológico das atividades.

A consulta individual poderá ser implementada na própria tela de atividades, evitando criar uma página redundante.

Avaliar a possibilidade de agrupamento das atividades por dia ou semana.

Priorizar a leitura rápida dos registros.

## 10. Tela de acompanhamento das dailies

Desenvolver uma interface para consultar a participação dos colaboradores nas reuniões diárias.

### Filtros

- Colaborador;
- Equipe;
- Semana;
- Mês;
- Período personalizado.

### Visualização

Apresentar uma tabela contendo:

- Nome do colaborador;
- Datas das reuniões;
- Situação de participação;
- Total de presenças;
- Total de ausências;
- Total de ausências justificadas;
- Percentual de participação, quando aplicável.

Considerar as seguintes situações:

- Presente;
- Ausente;
- Ausência justificada;
- Não aplicável;
- Sem registro.

Não considerar automaticamente férias, feriados, afastamentos, reuniões canceladas ou ausência de registro como faltas.

O percentual de participação deverá considerar apenas reuniões aplicáveis ao colaborador, com critérios documentados e sujeitos à validação dos responsáveis.

Nesta etapa, os registros serão exclusivamente simulados.

## 11. Tela de visão geral

Criar uma visão geral simples e complementar.

Apresentar:

- Quantidade de colaboradores no período;
- Quantidade de atividades registradas;
- Projetos com atividades registradas;
- Quantidade de dailies realizadas;
- Atividades mais recentes.

Evitar excesso de gráficos.

Caso seja utilizado algum gráfico, deverá possuir uma finalidade objetiva e facilitar a compreensão das informações.

Não criar rankings de produtividade ou comparações de desempenho entre colaboradores.

## 12. Dados simulados

Criar dados fictícios suficientes para testar os filtros e a navegação.

Utilizar como exemplos de projetos:

- SIEXT – Sistema de Extensão;
- SPM – Sistema de Pré-Matrícula;
- SFS – Sistema de Fiscalização;
- SPF – Sistema de Progressão Funcional;
- SRE – Sistema de Responsabilidades;
- API de Relatórios;
- Capacitação;
- Atividades administrativas.

Criar colaboradores fictícios, distribuídos em equipes fictícias.

Gerar atividades de diferentes semanas e meses, contemplando:

- Desenvolvimento de funcionalidades;
- Correção de erros;
- Refatoração;
- Testes;
- Documentação;
- Reuniões;
- Análise de requisitos;
- Capacitação;
- Atividades de suporte.

Criar registros simulados de participação nas dailies.

Identificar claramente na interface que se trata de um ambiente demonstrativo com dados fictícios.

## 13. Organização do frontend

Adotar uma estrutura modular, simples e preparada para evolução:

```text
sat-dgti/
├── README.md
├── docs/
│   ├── 01-contexto-e-escopo.md
│   ├── 02-requisitos-funcionais.md
│   ├── 03-prototipo-e-ux.md
│   ├── 04-arquitetura-proposta.md
│   └── 05-decisoes-e-pendencias.md
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── layouts/
    │   ├── pages/
    │   │   ├── Dashboard/
    │   │   ├── Activities/
    │   │   └── Attendance/
    │   ├── features/
    │   ├── hooks/
    │   ├── services/
    │   ├── mocks/
    │   ├── types/
    │   ├── routes/
    │   ├── theme/
    │   ├── utils/
    │   ├── App.tsx
    │   └── main.tsx
    ├── package.json
    └── vite.config.ts
```

A estrutura poderá ser simplificada caso existam diretórios desnecessários.

Não criar abstrações complexas sem necessidade concreta.

Separar os componentes visuais, as regras de filtragem e o acesso aos dados.

Criar uma camada de serviços que inicialmente consuma os dados simulados e que futuramente possa consumir a API Java.

## 14. Requisitos de qualidade

- Utilizar TypeScript com tipagem adequada.
- Evitar duplicação de código.
- Criar componentes reutilizáveis.
- Manter consistência visual entre as páginas.
- Garantir que os filtros funcionem efetivamente.
- Validar os intervalos de datas.
- Tratar resultados vazios.
- Prever estados de carregamento e erro.
- Utilizar datas no formato brasileiro.
- Garantir navegação por teclado.
- Utilizar boas práticas de acessibilidade.
- Evitar exposição de dados pessoais reais.
- Criar testes básicos para as regras de filtragem.
- Verificar a execução do lint e do build.

## 15. Documentação

Criar um README.md contendo:

- Descrição do projeto;
- Objetivos;
- Tecnologias utilizadas;
- Pré-requisitos;
- Instruções de instalação;
- Instruções de execução;
- Estrutura do projeto;
- Funcionalidades implementadas;
- Limitações do protótipo;
- Próximas etapas.

Documentar separadamente as funcionalidades confirmadas, as sugestões de implementação e as decisões que ainda dependem da validação dos responsáveis.

## 16. Etapas de execução

### Etapa 1 – Planejamento

- Analisar os requisitos apresentados;
- Pesquisar referências de interfaces;
- Definir a navegação;
- Documentar o escopo;
- Elaborar uma proposta visual.

### Etapa 2 – Estrutura inicial

- Inicializar o projeto React;
- Configurar TypeScript e Vite;
- Configurar rotas;
- Criar o tema visual;
- Implementar o layout institucional.

### Etapa 3 – Protótipo funcional

- Criar os dados simulados;
- Implementar a consulta de atividades;
- Implementar os filtros;
- Implementar o histórico individual;
- Implementar a consulta de participação nas dailies;
- Implementar a visão geral.

### Etapa 4 – Validação técnica

- Testar a navegação;
- Testar os filtros;
- Verificar a responsividade;
- Executar testes;
- Executar lint;
- Executar build;
- Corrigir problemas identificados;
- Atualizar a documentação.

### Etapa 5 – Apresentação

Preparar o protótipo para apresentação aos responsáveis pelo projeto.

Apresentar um resumo contendo:

- Telas desenvolvidas;
- Funcionalidades disponíveis;
- Decisões de interface;
- Limitações;
- Sugestões de evolução;
- Questões que precisam ser validadas.

## 17. Critérios de aceitação

O protótipo será considerado apto para apresentação quando:

- Executar localmente sem erros;
- Possuir navegação funcional;
- Permitir consultar atividades por colaborador;
- Permitir consultar atividades por semana, mês e intervalo de datas;
- Permitir combinar filtros;
- Apresentar o histórico das atividades;
- Apresentar os registros simulados de participação nas dailies;
- Possuir interface limpa e intuitiva;
- Estiver devidamente documentado;
- Não depender de backend ou banco de dados.

## 18. Instruções finais ao agente

Antes de modificar arquivos, verificar a estrutura existente do repositório e preservar eventuais configurações já realizadas.

Iniciar pelo planejamento e pela documentação do projeto. Em seguida, implementar o protótipo funcional do frontend.

Não limitar a entrega a uma descrição conceitual: criar os arquivos, componentes, páginas e funcionalidades necessários.

Não implementar funcionalidades que estejam fora do escopo da primeira etapa.

Não tomar decisões definitivas sobre autenticação, persistência, integrações ou regras administrativas sem validação.

Ao concluir o protótipo, interromper a evolução para o backend e aguardar a avaliação dos responsáveis.

O desenvolvimento deverá ser incremental, mantendo como prioridade a simplicidade, a facilidade de manutenção e a possibilidade de evolução futura.
