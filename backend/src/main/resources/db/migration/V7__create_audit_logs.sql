CREATE TABLE audit_logs (
    id        BIGSERIAL   PRIMARY KEY,
    username  VARCHAR(64) NOT NULL,
    action    VARCHAR(16) NOT NULL CHECK (action IN ('CREATE', 'UPDATE', 'DELETE')),
    entity    VARCHAR(32) NOT NULL,
    entity_id BIGINT      NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    details   TEXT        NOT NULL
);

CREATE INDEX idx_audit_logs_entity   ON audit_logs(entity, entity_id);
CREATE INDEX idx_audit_logs_username ON audit_logs(username);
