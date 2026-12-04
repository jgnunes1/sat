# Arquitetura proposta

O frontend é modularizado em tipos, mocks, serviço, utilidades, layout e páginas. A camada de serviço permite que os dados simulados sejam substituídos por chamadas REST sem alterar as telas.

## Backend e autenticação previstos

O protótipo atual usa dados fictícios. Na etapa de backend, a proposta é usar Java 21 com Spring Boot e integrar o módulo institucional `autenticador`, tomando o Assiste como referência.

O frontend encaminhará o CPF e a senha pelo fluxo de autenticação institucional. A API exigirá uma sessão válida para consultar e registrar atividades. Todo usuário autenticado poderá consultar também a visão geral e as dailies de todas as equipes. Os filtros por equipe delimitam os resultados da consulta. Ao registrar uma atividade, a API derivará a autoria da identidade autenticada. O CPF e a senha pertencem ao fluxo de login e ficam fora dos registros de atividade.

O [guia de integração com o autenticador](06-integracao-autenticador-assiste.md) reúne os arquivos de referência do Assiste, o fluxo de login e as dependências de homologação.
