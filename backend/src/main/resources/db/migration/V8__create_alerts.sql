CREATE TABLE alerts (
    id         BIGSERIAL   PRIMARY KEY,
    username   VARCHAR(64) NOT NULL,
    message    TEXT        NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    read       BOOLEAN     NOT NULL DEFAULT FALSE
);

CREATE INDEX idx_alerts_username_read ON alerts(username, read);
