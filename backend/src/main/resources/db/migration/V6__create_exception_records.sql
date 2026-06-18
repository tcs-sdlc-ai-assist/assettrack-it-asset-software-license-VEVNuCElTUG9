CREATE TABLE exception_records (
    id             BIGSERIAL   PRIMARY KEY,
    record_id      BIGINT      NOT NULL REFERENCES inventory_records(id) ON DELETE CASCADE,
    exception_type VARCHAR(50) NOT NULL,
    status         VARCHAR(20) NOT NULL DEFAULT 'PENDING'
                               CHECK (status IN ('PENDING', 'APPROVED', 'OVERRIDDEN', 'REJECTED')),
    sla_deadline   TIMESTAMPTZ NOT NULL,
    justification  TEXT,
    reviewed_by    VARCHAR(50),
    reviewed_at    TIMESTAMPTZ,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_exception_records_status    ON exception_records(status);
CREATE INDEX idx_exception_records_record_id ON exception_records(record_id);
