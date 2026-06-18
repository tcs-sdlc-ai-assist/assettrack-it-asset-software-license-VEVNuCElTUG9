CREATE MATERIALIZED VIEW mv_dashboard_compliance AS
SELECT
    a.id          AS asset_id,
    a.name        AS asset_name,
    a.owning_team,
    a.status,
    CASE
        WHEN a.status = 'ACTIVE' AND a.renewal_date >= CURRENT_DATE THEN true
        ELSE false
    END           AS compliant
FROM assets a;

CREATE UNIQUE INDEX idx_mv_compliance_asset_id ON mv_dashboard_compliance(asset_id);

CREATE MATERIALIZED VIEW mv_dashboard_exceptions_trends AS
SELECT
    TO_CHAR(created_at, 'YYYY-MM') AS month,
    COUNT(*)                       AS exception_count
FROM exception_records
GROUP BY TO_CHAR(created_at, 'YYYY-MM')
ORDER BY month;

CREATE MATERIALIZED VIEW mv_dashboard_sla_metrics AS
SELECT
    COALESCE(AVG(EXTRACT(EPOCH FROM (reviewed_at - created_at)) / 3600), 0) AS avg_review_time_hours,
    COUNT(*) FILTER (WHERE status = 'PENDING')                              AS pending_count,
    COUNT(*) FILTER (WHERE status IN ('APPROVED', 'OVERRIDDEN', 'REJECTED')) AS resolved_count,
    COUNT(*) FILTER (WHERE status = 'PENDING' AND sla_deadline < NOW())     AS sla_breach_count
FROM exception_records;
