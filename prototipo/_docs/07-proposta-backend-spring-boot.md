# Análise e proposta do backend Spring Boot

## Objetivo e situação atual

Este documento traduz os requisitos e o protótipo React em uma proposta para iniciar o backend do SAT. O backend precisa de um banco operacional persistente para registrar as presenças mensalmente. Foi preparado um DDL inicial PostgreSQL a pedido do projeto; a homologação dessa tecnologia com a DGTI ainda precisa ser confirmada. Ainda não há backend implementado nem contrato REST atualmente consumido pelo frontend.

O frontend está em `prototipo/sat-dgti`. As telas chamam `activityService`, que hoje consulta arrays locais em `src/mocks/data.ts`; filtros, totais e paginação são processados no navegador. A separação entre serviço, tipos e páginas facilita trocar os mocks por HTTP, mas os tipos ainda usam nomes de exibição em vez de identificadores persistentes.

## Requisitos considerados

Conforme os documentos de requisitos e de integração:

- Java 21 e Spring Boot são a base planejada.
- O login institucional é por CPF e senha com o módulo `autenticador`; a senha não deve ser armazenada pelo SAT.
- Toda pessoa autenticada pode consultar atividades, visão geral e dailies de todas as equipes.
- Para registrar atividade, a API deve obter a autoria da identidade autenticada, nunca confiar em um colaborador enviado pelo navegador.
- A participação nas dailies é atualmente levantada manualmente em uma planilha. O arquivo disponível tem uma aba de resumo e abas mensais de junho a novembro de 2026; no SAT, as presenças deverão ser registradas mês a mês em banco operacional.
- A tecnologia do banco, campos obrigatórios, fonte de equipes/projetos, eventual importação do histórico da planilha e algumas regras de negócio seguem pendentes.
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

O banco operacional é necessário para manter os registros mensais sem depender de uma planilha como armazenamento ativo. O DDL inicial em [sat_ddl_postgresql_inicial.sql](outros/sat_ddl_postgresql_inicial.sql) usa PostgreSQL 13 ou superior e inclui as tabelas conceituais abaixo. Confirmar a homologação do PostgreSQL e a versão do serviço com a DGTI antes de adotar o script como migration de produção. Cada reunião é persistida com sua própria data; o mês é um filtro/relatório, não uma tabela ou arquivo de banco separado.

#### Uso e status do DDL inicial

O arquivo SQL cria o schema `sat` e as tabelas do protótipo de banco; ele **não cria o database PostgreSQL nem configura usuário, senha ou permissões**. Para testar em uma instância PostgreSQL 13 ou superior, crie um database vazio e aplique o script:

```bash
createdb sat
psql -d sat -f prototipo/_docs/outros/sat_ddl_postgresql_inicial.sql
```

O script ainda não foi executado contra uma instância PostgreSQL. Antes de qualquer uso compartilhado, validar sua execução em um database descartável, revisar as premissas com a DGTI e, quando o backend Spring Boot for criado, migrá-lo para o mecanismo de versionamento de schema adotado pelo projeto.

Conceitos que provavelmente precisarão de persistência:

| Conceito | Responsabilidade |
| --- | --- |
| Colaborador | Vincular um identificador institucional estável ao perfil usado pelo SAT. Não usar CPF como autoria da atividade. |
| Equipe | Catálogo usado para filtrar e associar atividades e participantes. A origem oficial precisa ser definida. |
| Projeto/sistema | Catálogo dos projetos e categorias consultáveis. A origem oficial precisa ser definida. |
| Atividade | Data, descrição, situação opcional, projeto opcional, equipe associada e colaborador autor. |
| Reunião diária | Evento de daily, com data, equipe e situação (realizada/cancelada), separado dos registros individuais. |
| Participação | Relação reunião–colaborador com situação explícita, autoria e datas de registro/alteração. |
| Lote de importação (opcional) | Proveniência de uma carga histórica da planilha, com período, operador, resultado e referência para evitar reimportação duplicada. |

Associar a equipe à atividade no momento do registro, em vez de inferi-la sempre da equipe atual do colaborador, preserva a leitura histórica caso ocorram mudanças de equipe. Validar com os responsáveis se colaboradores podem pertencer a várias equipes.

### Modelo relacional proposto para presenças

Como o registro atual é manual, o banco será a fonte operacional das presenças futuras, registradas mês a mês por uma tela do SAT. A planilha existente pode servir para importar o histórico, se isso for desejado; não será necessária para a operação mensal depois da implantação.

| Tabela | Campos e regras conceituais |
| --- | --- |
| `daily_meeting` | `id`, `team_id`, `meeting_date`, `status` (`HELD`/`CANCELLED`), `created_by`, `created_at`. Cada linha representa uma reunião realizada ou cancelada. |
| `daily_participation` | `id`, `meeting_id`, `collaborator_id`, `status`, `recorded_by`, `recorded_at`, `updated_at`. Restrição única em `(meeting_id, collaborator_id)` impede duas presenças para a mesma pessoa na mesma reunião. |
| `daily_import_batch` (opcional) | `id`, nome/hash do arquivo, período importado, operador, horário, resultado. Usada somente se houver carga de dados históricos da planilha. |

`team`, `collaborator` e a identidade institucional devem ser referências a cadastros compartilhados, sem duplicar nomes como chaves. A equipe da reunião e o vínculo dos colaboradores precisam corresponder ao histórico; confirmar se existe uma daily única da DGTI ou reuniões distintas por equipe.

Valores persistidos sugeridos para `daily_participation.status`: `PRESENT`, `ABSENT`, `JUSTIFIED_ABSENCE`, `NOT_APPLICABLE` e `NO_RECORD`. A ausência de uma linha de participação não deve ser interpretada silenciosamente como falta. Para uma reunião realizada, o fluxo de registro pode criar inicialmente as participações aplicáveis como `NO_RECORD`; quem registrar a lista pode atualizar a situação. Reuniões canceladas não entram nos totais de presença ou ausência.

A planilha contém resumo e abas mensais, mas antes de usá-la como carga histórica será necessário mapear suas colunas e células para IDs de colaboradores, datas de reunião e situações. Recomenda-se validar a importação e apresentar erros antes de persistir; guardar o lote de origem permite rastrear o histórico sem manter o arquivo como mecanismo operacional.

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
| `POST /api/v1/dailies/meetings` | Registrar uma reunião e preparar as participações aplicáveis como `NO_RECORD`. | Perfil autorizado a definir |
| `PATCH /api/v1/dailies/meetings/{meetingId}/participations/{collaboratorId}` | Registrar ou corrigir a situação de uma pessoa na reunião. | Perfil autorizado a definir |
| `GET /api/v1/overview` | Consultar totais e atividades recentes da visão geral. | Autenticado |
| `POST /api/v1/dailies/imports` | Importar histórico da planilha, somente se a migração de dados for aprovada. | Perfil autorizado a definir |

As rotas de escrita das dailies atendem à operação mensal no SAT. O perfil autorizado a criar reuniões e alterar presenças ainda precisa ser definido; leitura continua disponível a todos os usuários autenticados. Não propor exclusão física de registros. Para corrigir uma situação, manter autor e data da alteração; decidir se é necessário histórico completo de cada versão.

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

### Registro e consulta de dailies

O `GET /dailies` deve aceitar `collaboratorId`, `teamId`, `from` e `to`. A resposta pode agrupar registros por colaborador, fornecendo situações por reunião, totais e percentual calculado segundo uma regra aprovada.

O processo atual usa a [planilha manual de participação](outros/Levantamento_Participacao_Dailies_2026_Completo.xlsx), que contém resumo geral e abas mensais. Não há indicação de integração automática com ferramenta de reuniões. Após a implantação, cada mês será operado no SAT: registrar as reuniões realizadas e as situações dos colaboradores no banco operacional. A planilha poderá ser usada para carga histórica, se aprovada, mas não será o meio de registrar os meses novos.

O modelo precisa representar reuniões e aplicabilidade, não apenas uma lista de presenças. A ausência de um registro não deve virar falta automaticamente. `NOT_APPLICABLE` e `NO_RECORD` não devem ser incluídos como ausência; confirmar se ausência justificada entra no denominador do percentual. A implementação atual do protótipo inclui registros justificados no denominador (`presenças / (presenças + ausências + justificadas)`), enquanto o texto explicativo da tela não deixa esse critério totalmente claro. Uma célula vazia na planilha só pode ser mapeada para `NO_RECORD` ou outra situação após confirmação do significado.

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
- A tela de dailies atual não oferece filtro por data e os mocks não representam a planilha manual nem a relação entre pessoas aplicáveis e reuniões realizadas.
- Os exemplos de identificação do colaborador, equipes e projetos são fictícios e não constituem cadastros oficiais.

## Fases recomendadas

1. **Fechar contratos e dependências:** confirmar JDK/Spring Boot suportados, acesso ao repositório Maven do autenticador, principal disponibilizado, banco homologado, catálogos oficiais e campos obrigatórios.
2. **Criar esqueleto do backend:** Spring Boot, configuração por ambiente, persistência escolhida, migrations, tratamento de erros e OpenAPI.
3. **Implementar autenticação e perfil:** validar sessão institucional e associar identidade autenticada ao colaborador SAT.
4. **Entregar o fluxo vertical de atividades:** registrar, listar e consultar detalhe com autenticação, filtros, ordenação e paginação. Ajustar o frontend para login, formulário e chamadas HTTP.
5. **Implementar a operação mensal de dailies:** criar reunião e participações no banco operacional, consultar por período e manter trilha de autoria/alterações. Se for preciso carregar o histórico da planilha, mapear e validar a importação separadamente.
6. **Implementar visão geral e homologar:** agregar dados persistidos e verificar acesso, autoria, filtros, respostas e comportamento com duas identidades.

## Decisões ainda necessárias

- Banco de dados e padrão de migrations adotado pela DGTI.
- Contrato definitivo/versão compatível do `autenticador`, identidade estável e configuração de homologação.
- Campos obrigatórios de atividade, status inicial, seleção de equipe e projeto opcional.
- Se a daily é única para toda a DGTI ou separada por equipe e como registrar colaboradores aplicáveis a cada reunião.
- Quais perfis podem criar reuniões e registrar/corrigir participações.
- Qual tecnologia/serviço de banco operacional é homologado pela DGTI.
- Se o histórico da planilha deve ser importado, quais períodos incluir e qual política usar para importação repetida.
- Cabeçalhos/formato estáveis da planilha e mapeamento de colaboradores/situações para eventual importação.
- Significado de células vazias e ausência de reunião; significado exato de “sem registro”.
- Se será necessário guardar histórico detalhado de correções ou somente `recorded_by`/`updated_at`.
- Inclusão ou não da ausência justificada no denominador percentual.
- Limites máximos de `size`, período consultável e volume esperado.
- Ambiente de implantação, política de CORS e exposição da documentação OpenAPI.
