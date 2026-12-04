# Análise e proposta do backend Spring Boot

## Objetivo e situação atual

Este documento traduz os requisitos e o protótipo React em uma proposta para iniciar o backend do SAT. É uma especificação preliminar: não há backend implementado, banco de dados escolhido ou contrato REST atualmente consumido pelo frontend.

O frontend está em `prototipo/sat-dgti`. As telas chamam `activityService`, que hoje consulta arrays locais em `src/mocks/data.ts`; filtros, totais e paginação são processados no navegador. A separação entre serviço, tipos e páginas facilita trocar os mocks por HTTP, mas os tipos ainda usam nomes de exibição em vez de identificadores persistentes.

## Requisitos considerados

Conforme os documentos de requisitos e de integração:

- Java 21 e Spring Boot são a base planejada.
- O login institucional é por CPF e senha com o módulo `autenticador`; a senha não deve ser armazenada pelo SAT.
- Toda pessoa autenticada pode consultar atividades, visão geral e dailies de todas as equipes.
- Para registrar atividade, a API deve obter a autoria da identidade autenticada, nunca confiar em um colaborador enviado pelo navegador.
- Banco, campos obrigatórios, fonte de equipes/projetos, fonte de participação nas dailies e algumas regras de negócio seguem pendentes.
- A cópia local do Assiste é referência para integração, não contrato automaticamente aprovado para o SAT. Compatibilidade e configuração do módulo `autenticador` devem ser confirmadas com a DGTI.

## Arquitetura recomendada

Começar com um **monólito modular**, sem microsserviços ou gateway próprio:

```text
sat-backend/
├── pom.xml
└── src/main/java/br/uerj/sat/
    ├── config/
    ├── security/
    ├── identity/
    ├── collaborator/
    ├── team/
    ├── project/
    ├── activity/
    ├── daily/
    ├── dashboard/
    └── shared/
```

Separar cada funcionalidade em controller, DTO, service e repository, mantendo regras de domínio fora dos controllers. Usar DTOs para não expor entidades JPA. A aplicação pode começar em um repositório/pacote implantável, com os módulos organizados por domínio.

### Persistência conceitual

O banco ainda não foi definido. Um banco relacional é uma opção adequada para as relações e consultas descritas, mas a escolha deve considerar os padrões e serviços homologados pela DGTI. Não criar tabelas nem migrations antes dessa decisão.

Conceitos que provavelmente precisarão de persistência:

| Conceito | Responsabilidade |
| --- | --- |
| Colaborador | Vincular um identificador institucional estável ao perfil usado pelo SAT. Não usar CPF como autoria da atividade. |
| Equipe | Catálogo usado para filtrar e associar atividades e participantes. A origem oficial precisa ser definida. |
| Projeto/sistema | Catálogo dos projetos e categorias consultáveis. A origem oficial precisa ser definida. |
| Atividade | Data, descrição, situação opcional, projeto opcional, equipe associada e colaborador autor. |
| Reunião diária | Evento/dia de reunião, separado dos registros individuais de participação. |
| Participação | Relação colaborador–reunião com situação explícita e informação suficiente para distinguir “não aplicável” e “sem registro”. |

Associar a equipe à atividade no momento do registro, em vez de inferi-la sempre da equipe atual do colaborador, preserva a leitura histórica caso ocorram mudanças de equipe. Validar com os responsáveis se colaboradores podem pertencer a várias equipes.

## Contrato REST inicial proposto

Prefixo sugerido: `/api/v1`. Datas devem trafegar em `YYYY-MM-DD`; identificadores de colaborador, equipe e projeto devem ser estáveis e não depender de nomes exibidos.

| Método e rota | Uso | Acesso |
| --- | --- | --- |
| `GET /api/v1/me` | Retornar o perfil SAT associado à identidade autenticada, para inicialização da interface. | Autenticado |
| `GET /api/v1/collaborators` | Fornecer opções de colaborador para filtros, com ID e nome de exibição. | Autenticado |
| `GET /api/v1/teams` | Fornecer opções de equipe. | Autenticado |
| `GET /api/v1/projects` | Fornecer opções de projeto/sistema. | Autenticado |
| `GET /api/v1/activities` | Consultar atividades com filtros, ordenação e paginação. | Autenticado |
| `GET /api/v1/activities/{id}` | Consultar uma atividade e sua descrição integral. | Autenticado |
| `POST /api/v1/activities` | Registrar atividade; autoria derivada do principal autenticado. | Autenticado |
| `GET /api/v1/dailies` | Consultar participação por colaborador/equipe/período, com totais. | Autenticado |
| `GET /api/v1/overview` | Consultar totais e atividades recentes da visão geral. | Autenticado |

Não propor `PUT`, `PATCH` ou `DELETE` na primeira entrega: edição e exclusão não estão definidas nos requisitos. Também não definir rotas de gravação de dailies até que se conheçam sua fonte e o processo responsável pelo registro.

### Consulta de atividades

Parâmetros candidatos para `GET /activities`:

```text
collaboratorId, teamId, projectId, status, from, to, page, size, sort
```

O frontend pode continuar oferecendo os atalhos “esta semana”, “mês anterior” etc., mas deve convertê-los em `from` e `to`. O backend recebe limites de datas inclusivos, valida `from <= to`, aplica os demais filtros em conjunto e restringe `sort` a campos permitidos.

Como a interface tem indicadores para o conjunto inteiro e paginação, a resposta precisa separar a página do resumo total. Exemplo ilustrativo:

```json
{
  "items": [],
  "page": 0,
  "size": 20,
  "totalElements": 0,
  "summary": {
    "completed": 0,
    "inProgress": 0
  }
}
```

Os totais devem refletir todos os filtros aplicados, não apenas os itens da página atual. O DTO do `POST /activities` não deve receber o colaborador autor. O `teamId` deve ser validado contra as equipes permitidas ao colaborador; se não houver múltipla associação, a equipe pode ser derivada da regra aprovada.

### Dailies e visão geral

O `GET /dailies` deve aceitar `collaboratorId`, `teamId`, `from` e `to`. A resposta pode agrupar registros por colaborador, fornecendo situações por reunião, totais e percentual calculado segundo uma regra aprovada.

O modelo precisa representar reuniões e aplicabilidade, não apenas uma lista de presenças. A ausência de um registro não deve virar falta automaticamente. “Não aplicável” e “sem registro” não devem ser incluídos como ausência; confirmar se ausência justificada entra no denominador do percentual. A implementação atual do protótipo inclui registros justificados no denominador (`presenças / (presenças + ausências + justificadas)`), enquanto o texto explicativo da tela não deixa esse critério totalmente claro.

O resumo de `/overview` deve usar as datas recebidas e derivar seus contadores das mesmas regras das consultas. No protótipo atual, a quantidade de dailies da visão geral é fixa e o endpoint deve substituí-la por dados efetivamente persistidos.

## Autenticação e segurança

1. Reutilizar o módulo institucional `autenticador` e os padrões validados pela DGTI; não criar armazenamento de senhas nem mecanismo JWT paralelo.
2. Confirmar no Assiste a versão/resolução Maven aprovada, filtros Spring usados, formato do principal, propriedades requeridas e comportamento de expiração.
3. Após o login institucional, enviar o token no cabeçalho `Authorization: Bearer <token>` se esse for o contrato homologado.
4. Validar a sessão em todas as rotas privadas. Sem token válido, retornar `401`; não assumir que ocultar telas no React protege a API.
5. Resolver o identificador institucional recebido para um colaborador SAT. Não aceitar autoria, perfil ou permissões declaradas pelo cliente.
6. Conforme o requisito atual, qualquer identidade autenticada consulta todas as equipes; o filtro de equipe é apenas uma busca, não autorização. Proteger futuras operações administrativas separadamente se forem adicionadas.
7. Usar HTTPS nos ambientes institucionais. Nunca registrar CPF, senha, token ou cabeçalho `Authorization` em logs.

Os exemplos no guia de integração com o Assiste ajudam a investigação, mas rotas como `/auth/modo` e `/auth/id-unico/login` pertencem à referência consultada e não devem ser copiadas para o SAT sem validação do contrato do módulo.

## Erros e documentação da API

Adotar respostas HTTP explícitas: `400` para parâmetros ou corpo inválidos, `401` para ausência/expiração de sessão, `404` para recurso inexistente e `500` para falhas inesperadas. Padronizar um corpo de erro com código, mensagem segura e identificador de correlação; não retornar stack traces.

Publicar OpenAPI/Swagger em ambiente de desenvolvimento/homologação, com exemplos fictícios e sem expor credenciais ou configurações institucionais. Criar testes de controller/service/repository e testes de integração cobrindo autenticação, filtros combinados, paginação, atribuição de autoria e as situações de dailies.

## Sequência do fluxo prioritário

<!-- mermaid-checked: every participant uses `participant Id as "Label"`, no \n in aliases/messages/notes, every alt/opt/loop closed by end, no `:` inside any alias -->
```mermaid
sequenceDiagram
    participant Browser as "Frontend SAT"
    participant Auth as "Autenticador UERJ"
    participant Api as "API SAT"
    participant Filter as "SecurityFilter"
    participant Service as "ActivityService"
    participant Repo as "ActivityRepository"
    participant Db as "Banco de dados"

    Browser->>Auth: Login institucional conforme contrato aprovado
    Auth-->>Browser: Token de acesso
    Browser->>Api: POST /api/v1/activities com Bearer token
    Api->>Filter: Validar token e resolver identidade
    Filter-->>Api: Principal autenticado
    Api->>Service: Registrar atividade e principal
    Service->>Repo: Salvar atividade com autoria resolvida
    Repo->>Db: INSERT atividade
    Db-->>Repo: Atividade persistida
    Repo-->>Service: Atividade criada
    Service-->>Api: ActivityResponse
    Api-->>Browser: 201 Created
    Browser->>Api: GET /api/v1/activities com filtros
    Api->>Filter: Validar token
    Filter-->>Api: Principal autenticado
    Api->>Service: Consultar filtros e página
    Service->>Repo: Buscar resultados e totais
    Repo->>Db: SELECT atividades
    Db-->>Repo: Página e totais
    Repo-->>Service: Resultado paginado
    Service-->>Api: ActivityPageResponse
    Api-->>Browser: 200 OK
```

## Lacunas entre o protótipo e o backend

- As telas atuais ainda consultam mocks; não fazem requisições HTTP.
- O protótipo não contém tela de login nem formulário de registro de atividade, embora esses fluxos estejam nos requisitos mais recentes.
- O filtro de atividades opera com nomes e paginação local; a integração deve migrar para IDs e paginação remota.
- A tela de dailies atual não oferece filtro por data e não é possível determinar, nos mocks, a relação entre pessoas aplicáveis e reuniões realizadas.
- Os exemplos de identificação do colaborador, equipes e projetos são fictícios e não constituem cadastros oficiais.

## Fases recomendadas

1. **Fechar contratos e dependências:** confirmar JDK/Spring Boot suportados, acesso ao repositório Maven do autenticador, principal disponibilizado, banco homologado, catálogos oficiais e campos obrigatórios.
2. **Criar esqueleto do backend:** Spring Boot, configuração por ambiente, persistência escolhida, migrations, tratamento de erros e OpenAPI.
3. **Implementar autenticação e perfil:** validar sessão institucional e associar identidade autenticada ao colaborador SAT.
4. **Entregar o fluxo vertical de atividades:** registrar, listar e consultar detalhe com autenticação, filtros, ordenação e paginação. Ajustar o frontend para login, formulário e chamadas HTTP.
5. **Implementar dailies:** após definir origem dos registros, reuniões aplicáveis e regra percentual.
6. **Implementar visão geral e homologar:** agregar dados persistidos e verificar acesso, autoria, filtros, respostas e comportamento com duas identidades.

## Decisões ainda necessárias

- Banco de dados e padrão de migrations adotado pela DGTI.
- Contrato definitivo/versão compatível do `autenticador`, identidade estável e configuração de homologação.
- Campos obrigatórios de atividade, status inicial, seleção de equipe e projeto opcional.
- Fonte e processo operacional dos registros de daily; significado exato de “sem registro”.
- Inclusão ou não da ausência justificada no denominador percentual.
- Limites máximos de `size`, período consultável e volume esperado.
- Ambiente de implantação, política de CORS e exposição da documentação OpenAPI.
