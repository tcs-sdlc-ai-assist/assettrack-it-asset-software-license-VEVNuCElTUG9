package com.assettrack.config;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DashboardRefreshScheduler {

    private static final Logger log = LoggerFactory.getLogger(DashboardRefreshScheduler.class);

    @PersistenceContext
    private EntityManager entityManager;

    @Scheduled(fixedRate = 300000)
    @Transactional
    public void refreshMaterializedViews() {
        log.info("Starting materialized view refresh");

        try {
            entityManager.createNativeQuery("REFRESH MATERIALIZED VIEW CONCURRENTLY mv_dashboard_compliance")
                    .executeUpdate();
            log.info("Refreshed mv_dashboard_compliance");

            entityManager.createNativeQuery("REFRESH MATERIALIZED VIEW CONCURRENTLY mv_dashboard_exceptions_trends")
                    .executeUpdate();
            log.info("Refreshed mv_dashboard_exceptions_trends");

            entityManager.createNativeQuery("REFRESH MATERIALIZED VIEW CONCURRENTLY mv_dashboard_sla_metrics")
                    .executeUpdate();
            log.info("Refreshed mv_dashboard_sla_metrics");

            log.info("Materialized view refresh completed successfully");
        } catch (Exception e) {
            log.error("Failed to refresh materialized views: {}", e.getMessage(), e);
            throw e;
        }
    }
}
