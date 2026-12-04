-- DDL inicial do SAT para PostgreSQL 13 ou superior.
-- Executar uma vez, dentro do banco previamente criado para o SAT:
--   createdb sat
--   psql -d sat -f sat_ddl_postgresql_inicial.sql
--
-- Premissas deste rascunho:
--   * Cada reunião diária pertence a uma equipe.
--   * Cada colaborador possui no máximo um registro por reunião.
--   * Ausência de registro não significa ausência; usar NO_RECORD.
--   * O percentual de participação será calculado pela aplicação após
--     validação da regra de negócio, não armazenado nesta estrutura.
--   * Não são armazenados CPF, senha, token nem texto com justificativa.
--
-- Antes de homologar: confirmar o modelo de reuniões, o identificador
-- institucional estável, o banco/versão homologados e as permissões de escrita.

CREATE SCHEMA sat;
SET search_path TO sat, public;

CREATE TABLE collaborator (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    identity_subject VARCHAR(160) NOT NULL UNIQUE,
    display_name VARCHAR(160) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT collaborator_display_name_not_blank
        CHECK (length(btrim(display_name)) > 0),
    CONSTRAINT collaborator_identity_subject_not_blank
        CHECK (length(btrim(identity_subject)) > 0)
);

CREATE TABLE team (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(40) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT team_code_not_blank CHECK (length(btrim(code)) > 0),
    CONSTRAINT team_name_not_blank CHECK (length(btrim(name)) > 0)
);

CREATE TABLE collaborator_team (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    collaborator_id UUID NOT NULL REFERENCES collaborator (id),
    team_id UUID NOT NULL REFERENCES team (id),
    valid_from DATE NOT NULL,
    valid_to DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT collaborator_team_valid_dates
        CHECK (valid_to IS NULL OR valid_to >= valid_from),
    CONSTRAINT collaborator_team_start_unique
        UNIQUE (collaborator_id, team_id, valid_from)
);

CREATE INDEX collaborator_team_team_dates_idx
    ON collaborator_team (team_id, valid_from, valid_to);

CREATE TABLE project (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(40) NOT NULL UNIQUE,
    name VARCHAR(160) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT project_code_not_blank CHECK (length(btrim(code)) > 0),
    CONSTRAINT project_name_not_blank CHECK (length(btrim(name)) > 0)
);

CREATE TABLE activity (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_date DATE NOT NULL,
    collaborator_id UUID NOT NULL REFERENCES collaborator (id),
    team_id UUID NOT NULL REFERENCES team (id),
    project_id UUID REFERENCES project (id),
    description TEXT NOT NULL,
    status VARCHAR(20),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT activity_description_not_blank
        CHECK (length(btrim(description)) > 0),
    CONSTRAINT activity_status_valid
        CHECK (status IS NULL OR status IN ('COMPLETED', 'IN_PROGRESS', 'PLANNED'))
);

CREATE INDEX activity_date_idx ON activity (activity_date DESC);
CREATE INDEX activity_collaborator_date_idx
    ON activity (collaborator_id, activity_date DESC);
CREATE INDEX activity_team_date_idx
    ON activity (team_id, activity_date DESC);
CREATE INDEX activity_project_date_idx
    ON activity (project_id, activity_date DESC)
    WHERE project_id IS NOT NULL;

CREATE TABLE daily_meeting (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    team_id UUID NOT NULL REFERENCES team (id),
    meeting_date DATE NOT NULL,
    status VARCHAR(12) NOT NULL,
    created_by UUID NOT NULL REFERENCES collaborator (id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_by UUID REFERENCES collaborator (id),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT daily_meeting_status_valid
        CHECK (status IN ('HELD', 'CANCELLED'))
);

CREATE INDEX daily_meeting_team_date_idx
    ON daily_meeting (team_id, meeting_date DESC);
CREATE INDEX daily_meeting_date_idx
    ON daily_meeting (meeting_date DESC);

CREATE TABLE daily_participation (
    meeting_id UUID NOT NULL REFERENCES daily_meeting (id),
    collaborator_id UUID NOT NULL REFERENCES collaborator (id),
    status VARCHAR(24) NOT NULL DEFAULT 'NO_RECORD',
    created_by UUID NOT NULL REFERENCES collaborator (id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_by UUID REFERENCES collaborator (id),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (meeting_id, collaborator_id),
    CONSTRAINT daily_participation_status_valid
        CHECK (
            status IN (
                'PRESENT',
                'ABSENT',
                'JUSTIFIED_ABSENCE',
                'NOT_APPLICABLE',
                'NO_RECORD'
            )
        )
);

CREATE INDEX daily_participation_collaborator_idx
    ON daily_participation (collaborator_id, meeting_id);

COMMENT ON COLUMN collaborator.identity_subject IS
    'Identificador estável fornecido pelo autenticador institucional; não armazenar CPF aqui.';
COMMENT ON TABLE collaborator_team IS
    'Histórico de associação do colaborador às equipes; validar regras de múltiplas equipes.';
COMMENT ON TABLE daily_participation IS
    'Um registro por colaborador e reunião. NO_RECORD não equivale a ABSENT.';
COMMENT ON COLUMN daily_meeting.status IS
    'Reuniões CANCELLED devem ser excluídas dos totais de participação.';

CREATE FUNCTION set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;

CREATE TRIGGER collaborator_set_updated_at
    BEFORE UPDATE ON collaborator
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER team_set_updated_at
    BEFORE UPDATE ON team
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER project_set_updated_at
    BEFORE UPDATE ON project
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER activity_set_updated_at
    BEFORE UPDATE ON activity
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER daily_meeting_set_updated_at
    BEFORE UPDATE ON daily_meeting
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER daily_participation_set_updated_at
    BEFORE UPDATE ON daily_participation
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
