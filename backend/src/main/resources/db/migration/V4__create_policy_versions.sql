CREATE TABLE policy_versions (
    id             BIGSERIAL   PRIMARY KEY,
    policy_id      BIGINT      NOT NULL REFERENCES license_policies(id) ON DELETE CASCADE,
    version        INT         NOT NULL,
    change_summary TEXT        NOT NULL,
    changed_by     VARCHAR(50) NOT NULL,
    changed_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_policy_versions_policy_id ON policy_versions(policy_id);
