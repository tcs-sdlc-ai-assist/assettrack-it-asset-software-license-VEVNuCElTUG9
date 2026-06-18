CREATE TABLE license_policies (
    id                  BIGSERIAL    PRIMARY KEY,
    name                VARCHAR(100) NOT NULL,
    seat_limit          INT          NOT NULL,
    renewal_window_days INT          NOT NULL,
    exemptions          TEXT,
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
