CREATE TABLE assets (
    id           BIGSERIAL    PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    category     VARCHAR(50)  NOT NULL,
    owning_team  VARCHAR(50)  NOT NULL,
    renewal_date DATE         NOT NULL,
    policy_id    BIGINT       REFERENCES license_policies(id) ON DELETE SET NULL,
    status       VARCHAR(20)  NOT NULL DEFAULT 'ACTIVE'
                              CHECK (status IN ('ACTIVE', 'INACTIVE', 'RETIRED')),
    created_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_assets_policy_id ON assets(policy_id);
CREATE INDEX idx_assets_status    ON assets(status);
