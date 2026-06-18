CREATE TABLE inventory_records (
    id           BIGSERIAL    PRIMARY KEY,
    upload_id    VARCHAR(50)  NOT NULL,
    asset_name   VARCHAR(100) NOT NULL,
    serial       VARCHAR(100) NOT NULL UNIQUE,
    owner        VARCHAR(100) NOT NULL,
    status       VARCHAR(20)  NOT NULL DEFAULT 'PENDING',
    validated_at TIMESTAMPTZ,
    created_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_inventory_records_upload_id ON inventory_records(upload_id);
