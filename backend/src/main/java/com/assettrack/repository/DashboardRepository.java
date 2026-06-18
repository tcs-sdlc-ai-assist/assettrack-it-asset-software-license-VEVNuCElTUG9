package com.assettrack.repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;

import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class DashboardRepository {

    @PersistenceContext
    private EntityManager entityManager;

    /**
     * Returns compliance summary from the mv_dashboard_compliance materialized view.
     * Result is a single Object[] with [total, compliant_count, non_compliant_count].
     */
    @SuppressWarnings("unchecked")
    public List<Object[]> getComplianceSummary() {
        String sql = "SELECT COUNT(*) AS total, " +
                "COUNT(*) FILTER (WHERE compliant = true) AS compliant_count, " +
                "COUNT(*) FILTER (WHERE compliant = false) AS non_compliant_count " +
                "FROM mv_dashboard_compliance";
        Query query = entityManager.createNativeQuery(sql);
        return query.getResultList();
    }

    /**
     * Returns compliance chart data grouped by owning_team from the mv_dashboard_compliance materialized view.
     * Each Object[] contains [owning_team, count].
     */
    @SuppressWarnings("unchecked")
    public List<Object[]> getComplianceChartData() {
        String sql = "SELECT owning_team, COUNT(*) FILTER (WHERE compliant = true) AS compliant_count " +
                "FROM mv_dashboard_compliance " +
                "GROUP BY owning_team " +
                "ORDER BY owning_team";
        Query query = entityManager.createNativeQuery(sql);
        return query.getResultList();
    }

    /**
     * Returns overdue renewals from the assets table.
     * Each Object[] contains [id, name, renewal_date, owning_team, days_overdue].
     */
    @SuppressWarnings("unchecked")
    public List<Object[]> getOverdueRenewals() {
        String sql = "SELECT id, name, renewal_date, owning_team, " +
                "(CURRENT_DATE - renewal_date) AS days_overdue " +
                "FROM assets " +
                "WHERE renewal_date < CURRENT_DATE AND status = 'ACTIVE' " +
                "ORDER BY renewal_date ASC";
        Query query = entityManager.createNativeQuery(sql);
        return query.getResultList();
    }

    /**
     * Returns exception trends from the mv_dashboard_exceptions_trends materialized view.
     * Each Object[] contains [month, exception_count].
     * Limited to the most recent 12 months.
     */
    @SuppressWarnings("unchecked")
    public List<Object[]> getExceptionTrends() {
        String sql = "SELECT month, exception_count " +
                "FROM mv_dashboard_exceptions_trends " +
                "ORDER BY month DESC " +
                "LIMIT 12";
        Query query = entityManager.createNativeQuery(sql);
        return query.getResultList();
    }

    /**
     * Returns SLA metrics from the mv_dashboard_sla_metrics materialized view.
     * Result is a single Object[] with [avg_review_time_hours, pending_count, resolved_count, sla_breach_count].
     */
    @SuppressWarnings("unchecked")
    public List<Object[]> getSlaMetrics() {
        String sql = "SELECT avg_review_time_hours, pending_count, resolved_count, sla_breach_count " +
                "FROM mv_dashboard_sla_metrics";
        Query query = entityManager.createNativeQuery(sql);
        return query.getResultList();
    }

    /**
     * Returns the pending exception backlog joined with inventory records.
     * Each Object[] contains [exception_id, asset_name, status, sla_deadline].
     */
    @SuppressWarnings("unchecked")
    public List<Object[]> getBacklog() {
        String sql = "SELECT e.id, ir.asset_name, e.status, e.sla_deadline " +
                "FROM exception_records e " +
                "JOIN inventory_records ir ON e.record_id = ir.id " +
                "WHERE e.status = 'PENDING' " +
                "ORDER BY e.sla_deadline ASC";
        Query query = entityManager.createNativeQuery(sql);
        return query.getResultList();
    }
}
