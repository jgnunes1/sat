# Integração do SAT com o autenticador da UERJ

O SAT terá login institucional por CPF e senha. Todo usuário autenticado poderá consultar atividades, visão geral e dailies de todas as equipes. Para registrar uma atividade, a API atribuirá a autoria a partir da identidade autenticada. O filtro por equipe serve para refinar os resultados.

## Referência consultada

Os caminhos abaixo são relativos à raiz da cópia local do Assiste. Os nomes dos diretórios correspondem à versão consultada.

| Arquivo no Assiste | O que consultar |
| --- | --- |
| `assiste-backend-feature-beneficios/pom.xml` | Java 21, Spring Boot 3.3.5 na referência, dependência `br.uerj:autenticador:v2.1.1` e repositório Maven com ID `gitlab-maven`. Confirmar a versão compatível e aprovada para o SAT. |
| `assiste-backend-feature-beneficios/src/main/java/br/uerj/assiste/ApiAssisteApplication.java` | Registro dos componentes externos do autenticador no Spring. |
| `assiste-backend-feature-beneficios/src/main/java/br/uerj/assiste/config/SecurityConfig.java` | Integração do `SecurityFilter` do módulo com o Spring Security, autenticação por requisição e proteção das rotas da API. As exceções de acesso do Assiste pertencem às regras daquele sistema. |
| `assiste-backend-feature-beneficios/src/main/resources/application-exemplo.properties` | Referência para as propriedades externas esperadas. Obter a configuração de homologação do SAT com a DGTI. |
| `assiste-frontend-feature-benecifios/src/api/Api.js` | Contrato usado pelo React para descobrir o modo de autenticação e enviar CPF e senha. |
| `assiste-frontend-feature-benecifios/src/contexts/AuthContext.jsx` | Inicialização e revalidação da sessão, tratamento de token, expiração e saída. |
| `assiste-frontend-feature-benecifios/src/routes/RotaProtegida.jsx` | Aguarda a verificação da sessão antes de abrir a tela ou redirecionar para o login. |
| `assiste-frontend-feature-benecifios/src/pages/Login/LoginView.jsx` e `src/pages/Login/form/LoginForm.jsx` no mesmo frontend | Apresentação do login e entrada de CPF e senha. |

## Fluxo encontrado no Assiste

1. O React consulta `GET /auth/modo` na API do Assiste. O modo Id Único é usado quando `sigEnabled=false`.
2. O React envia `POST /auth/id-unico/login` com JSON contendo `cpf` e `senha`. Em caso de sucesso, o frontend espera um `token` JWT e aceita um `perfil` opcional na resposta.
3. O contexto React lê o campo `id_unico` do token para preencher o usuário na interface. Para o SAT, confirmar com a DGTI qual identificador estável a API deve usar para localizar o colaborador após validar o token.
4. O Assiste armazena o token em `localStorage`. A estratégia de armazenamento, revalidação e saída do SAT precisa ser definida para o ambiente institucional.

Esses caminhos são relativos à URL base da API no React do Assiste. O contrato do SAT ainda precisa ser definido. O Assiste tem também um fluxo com token do SIG e chamadas de sessão que usam outra URL base. A referência para o requisito do SAT é o fluxo Id Único por CPF e senha.

## Retomar em outro computador

- Clonar o SAT e preparar Node.js conforme o README do projeto para executar o protótipo React. Para o backend, preparar JDK 21 e Maven.
- Obter acesso autorizado ao Assiste e ao repositório Maven institucional para resolver `br.uerj:autenticador`. Confirmar se o acesso de casa exige VPN ou outra configuração e obter da DGTI o procedimento de acesso.
- Solicitar os parâmetros de homologação para o SAT, uma conta de teste autorizada e o contrato da identidade autenticada. Usar configuração local ou os segredos do ambiente para credenciais e chaves. Manter no GitHub a documentação e os exemplos sanitizados, com valores fictícios.
- Definir o banco operacional homologado, os campos obrigatórios da atividade e a origem das listas de equipes e projetos. A lista de presença é atualmente preenchida manualmente usando a [planilha em outros](outros/Levantamento_Participacao_Dailies_2026_Completo.xlsx); no SAT, o registro deverá ser feito mensalmente na aplicação e persistido no banco. A importação da planilha poderá ser avaliada para carregar histórico. O critério de participação ainda precisa ser confirmado.

## Primeira entrega do backend

Implementar e validar o fluxo **entrar → registrar uma atividade → encontrá-la na consulta**. Proteger a gravação e a leitura na API. Em homologação, verificar que uma sessão ausente ou expirada impede acesso, que a autoria vem da identidade autenticada e que uma segunda conta autenticada consegue consultar a atividade de outra equipe. CPF e senha ficam restritos ao fluxo de autenticação.

A referência foi levantada por leitura do código local. A resolução da dependência fora da rede institucional e o login de homologação ainda precisam ser verificados.
