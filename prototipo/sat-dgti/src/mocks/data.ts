import type { Activity, DailyRecord } from '../types'

export const teams = ['Portal e Serviços', 'Dados e Integração', 'Qualidade e Suporte']

export const collaborators = [
  'Ana Ribeiro',
  'Bruno Lima',
  'Carla Mendes',
  'Diego Souza',
  'Fernanda Alves',
  'Gustavo Pereira',
  'Helena Castro',
  'Lucas Martins',
]

export const projects = [
  'SIEXT – Sistema de Extensão',
  'SPM – Sistema de Pré-Matrícula',
  'SFS – Sistema de Fiscalização',
  'SPF – Sistema de Progressão Funcional',
  'SRE – Sistema de Responsabilidades',
  'API de Relatórios',
  'Capacitação',
  'Atividades administrativas',
]

export const activities: Activity[] = [
  { id: 1, date: '2026-11-27', collaborator: 'Ana Ribeiro', team: 'Portal e Serviços', project: 'SIEXT – Sistema de Extensão', description: 'Implementação do fluxo de inscrições e ajustes nas validações dos campos obrigatórios do formulário.', status: 'Concluída' },
  { id: 2, date: '2026-11-26', collaborator: 'Bruno Lima', team: 'Dados e Integração', project: 'API de Relatórios', description: 'Correção da paginação dos endpoints de relatórios e atualização da documentação técnica.', status: 'Em andamento' },
  { id: 3, date: '2026-11-26', collaborator: 'Carla Mendes', team: 'Qualidade e Suporte', project: 'SPM – Sistema de Pré-Matrícula', description: 'Execução dos testes de regressão das etapas de seleção e matrícula.', status: 'Concluída' },
  { id: 4, date: '2026-11-25', collaborator: 'Diego Souza', team: 'Dados e Integração', project: 'SFS – Sistema de Fiscalização', description: 'Análise das regras de consistência entre unidades administrativas e atualização do modelo de dados.', status: 'Concluída' },
  { id: 5, date: '2026-11-24', collaborator: 'Fernanda Alves', team: 'Portal e Serviços', project: 'SPF – Sistema de Progressão Funcional', description: 'Desenvolvimento da tela de acompanhamento de solicitações e mensagens de validação.', status: 'Em andamento' },
  { id: 6, date: '2026-11-23', collaborator: 'Gustavo Pereira', team: 'Qualidade e Suporte', project: 'SRE – Sistema de Responsabilidades', description: 'Preparação dos cenários de teste e documentação dos resultados encontrados.', status: 'Concluída' },
  { id: 7, date: '2026-11-20', collaborator: 'Helena Castro', team: 'Portal e Serviços', project: 'Atividades administrativas', description: 'Atualização da documentação de processos e organização dos registros da equipe.', status: 'Concluída' },
  { id: 8, date: '2026-11-19', collaborator: 'Lucas Martins', team: 'Dados e Integração', project: 'API de Relatórios', description: 'Refatoração das consultas usadas na geração dos indicadores de extensão.', status: 'Em andamento' },
  { id: 9, date: '2026-11-18', collaborator: 'Ana Ribeiro', team: 'Portal e Serviços', project: 'SIEXT – Sistema de Extensão', description: 'Reunião de alinhamento sobre requisitos e correção de erros encontrados na homologação.', status: 'Concluída' },
  { id: 10, date: '2026-11-17', collaborator: 'Bruno Lima', team: 'Dados e Integração', project: 'SPM – Sistema de Pré-Matrícula', description: 'Integração com o serviço de dados acadêmicos e tratamento dos retornos da API.', status: 'Em andamento' },
  { id: 11, date: '2026-11-13', collaborator: 'Carla Mendes', team: 'Qualidade e Suporte', project: 'Capacitação', description: 'Participação em capacitação sobre acessibilidade em interfaces web.', status: 'Concluída' },
  { id: 12, date: '2026-11-10', collaborator: 'Diego Souza', team: 'Dados e Integração', project: 'SFS – Sistema de Fiscalização', description: 'Desenvolvimento de rotina de importação e validação de documentos.', status: 'Concluída' },
  { id: 13, date: '2026-11-06', collaborator: 'Fernanda Alves', team: 'Portal e Serviços', project: 'SPF – Sistema de Progressão Funcional', description: 'Análise de requisitos das notificações por status da solicitação.', status: 'Concluída' },
  { id: 14, date: '2026-11-03', collaborator: 'Gustavo Pereira', team: 'Qualidade e Suporte', project: 'SRE – Sistema de Responsabilidades', description: 'Suporte à equipe responsável pela homologação e registro das ocorrências.', status: 'Em andamento' },
  { id: 15, date: '2026-10-29', collaborator: 'Helena Castro', team: 'Portal e Serviços', project: 'SIEXT – Sistema de Extensão', description: 'Planejamento da próxima entrega e atualização dos critérios de aceitação.', status: 'Planejada' },
  { id: 16, date: '2026-10-22', collaborator: 'Lucas Martins', team: 'Dados e Integração', project: 'API de Relatórios', description: 'Correção de falhas no cálculo agregado e revisão dos testes unitários.', status: 'Concluída' },
  { id: 17, date: '2026-10-15', collaborator: 'Ana Ribeiro', team: 'Portal e Serviços', project: 'SPM – Sistema de Pré-Matrícula', description: 'Ajustes de interface e validações aplicadas aos dados cadastrais.', status: 'Concluída' },
  { id: 18, date: '2026-09-28', collaborator: 'Bruno Lima', team: 'Dados e Integração', project: 'SRE – Sistema de Responsabilidades', description: 'Documentação da integração e apoio à configuração do ambiente de testes.', status: 'Concluída' },
]

const dailiesDates = ['2026-11-23', '2026-11-24', '2026-11-25', '2026-11-26', '2026-11-27']

export const dailyRecords: DailyRecord[] = collaborators.flatMap((collaborator, index) =>
  dailiesDates.map((date, dayIndex) => {
    const team = teams[index % teams.length]
    let status: DailyRecord['status'] = 'Presente'
    if ((index + dayIndex) % 11 === 0) status = 'Ausente'
    else if ((index + dayIndex) % 13 === 0) status = 'Ausência justificada'
    else if (dayIndex === 0 && index === 7) status = 'Não aplicável'
    return { collaborator, team, date, status }
  }),
)
