package com.assettrack.service;

import com.assettrack.dto.dashboard.BacklogDto;
import com.assettrack.dto.dashboard.BacklogItem;
import com.assettrack.dto.dashboard.ChartDataItem;
import com.assettrack.dto.dashboard.ComplianceDto;
import com.assettrack.dto.dashboard.ExceptionTrendsDto;
import com.assettrack.dto.dashboard.OverdueAssetItem;
import com.assettrack.dto.dashboard.OverdueRenewalsDto;
import com.assettrack.dto.dashboard.SlaMetricsDto;
import com.assettrack.dto.dashboard.TrendItem;
import com.assettrack.exception.DashboardException;
import com.assettrack.repository.DashboardRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Date;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class DashboardService {

    private static final Logger log = LoggerFactory.getLogger(DashboardService.class);

    private final DashboardRepository dashboardRepository;

    public DashboardService(DashboardRepository dashboardRepository) {
        this.dashboardRepository = dashboardRepository;
    }

    @Cacheable("dashboard")
    public ComplianceDto getComplianceData() {
        try {
            log.debug("Fetching compliance data from dashboard repository");

            List<Object[]> summaryRows = dashboardRepository.getComplianceSummary();
            if (summaryRows == null || summaryRows.isEmpty()) {
                log.warn("No compliance summary data returned");
                return new ComplianceDto(0.0, 0, 0, 0, List.of());
            }

            Object[] summary = summaryRows.get(0);
            int total = ((Number) summary[0]).intValue();
            int compliant = ((Number) summary[1]).intValue();
            int nonCompliant = ((Number) summary[2]).intValue();

            double compliancePercent = total > 0
                    ? Math.round(((double) compliant / total) * 10000.0) / 100.0
                    : 0.0;

            List<Object[]> chartRows = dashboardRepository.getComplianceChartData();
            List<ChartDataItem> chartData = new ArrayList<>();
            if (chartRows != null) {
                for (Object[] row : chartRows) {
                    String label = (String) row[0];
                    int value = ((Number) row[1]).intValue();
                    chartData.add(new ChartDataItem(label, value));
                }
            }

            log.info("Compliance data loaded: total={}, compliant={}, nonCompliant={}, percent={}",
                    total, compliant, nonCompliant, compliancePercent);

            return new ComplianceDto(compliancePercent, total, compliant, nonCompliant, chartData);
        } catch (DashboardException e) {
            throw e;
        } catch (Exception e) {
            log.error("Failed to fetch compliance data", e);
            throw new DashboardException("Failed to fetch compliance data", e);
        }
    }

    public OverdueRenewalsDto getOverdueRenewals() {
        try {
            log.debug("Fetching overdue renewals from dashboard repository");

            List<Object[]> rows = dashboardRepository.getOverdueRenewals();
            List<OverdueAssetItem> items = new ArrayList<>();
            if (rows != null) {
                for (Object[] row : rows) {
                    Long assetId = ((Number) row[0]).longValue();
                    String assetName = (String) row[1];
                    java.time.LocalDate renewalDate = ((Date) row[2]).toLocalDate();
                    String ownerTeam = (String) row[3];
                    int daysOverdue = ((Number) row[4]).intValue();
                    items.add(new OverdueAssetItem(assetId, assetName, renewalDate, daysOverdue, ownerTeam));
                }
            }

            log.info("Overdue renewals loaded: count={}", items.size());
            return new OverdueRenewalsDto(items);
        } catch (DashboardException e) {
            throw e;
        } catch (Exception e) {
            log.error("Failed to fetch overdue renewals", e);
            throw new DashboardException("Failed to fetch overdue renewals", e);
        }
    }

    public ExceptionTrendsDto getExceptionTrends() {
        try {
            log.debug("Fetching exception trends from dashboard repository");

            List<Object[]> rows = dashboardRepository.getExceptionTrends();
            List<TrendItem> items = new ArrayList<>();
            if (rows != null) {
                for (Object[] row : rows) {
                    String month = (String) row[0];
                    int exceptionCount = ((Number) row[1]).intValue();
                    items.add(new TrendItem(month, exceptionCount));
                }
            }

            log.info("Exception trends loaded: count={}", items.size());
            return new ExceptionTrendsDto(items);
        } catch (DashboardException e) {
            throw e;
        } catch (Exception e) {
            log.error("Failed to fetch exception trends", e);
            throw new DashboardException("Failed to fetch exception trends", e);
        }
    }

    public SlaMetricsDto getSlaMetrics() {
        try {
            log.debug("Fetching SLA metrics from dashboard repository");

            List<Object[]> rows = dashboardRepository.getSlaMetrics();
            if (rows == null || rows.isEmpty()) {
                log.warn("No SLA metrics data returned");
                return new SlaMetricsDto(0.0, 0, 0, 0);
            }

            Object[] row = rows.get(0);
            double avgReviewTimeHours = ((Number) row[0]).doubleValue();
            int pendingCount = ((Number) row[1]).intValue();
            int resolvedCount = ((Number) row[2]).intValue();
            int slaBreachCount = ((Number) row[3]).intValue();

            log.info("SLA metrics loaded: avgReviewTime={}, pending={}, resolved={}, breaches={}",
                    avgReviewTimeHours, pendingCount, resolvedCount, slaBreachCount);

            return new SlaMetricsDto(avgReviewTimeHours, pendingCount, resolvedCount, slaBreachCount);
        } catch (DashboardException e) {
            throw e;
        } catch (Exception e) {
            log.error("Failed to fetch SLA metrics", e);
            throw new DashboardException("Failed to fetch SLA metrics", e);
        }
    }

    public BacklogDto getBacklog() {
        try {
            log.debug("Fetching backlog from dashboard repository");

            List<Object[]> rows = dashboardRepository.getBacklog();
            List<BacklogItem> items = new ArrayList<>();
            if (rows != null) {
                for (Object[] row : rows) {
                    Long exceptionId = ((Number) row[0]).longValue();
                    String assetName = (String) row[1];
                    String status = (String) row[2];
                    java.time.Instant slaDeadline = ((Timestamp) row[3]).toInstant();
                    items.add(new BacklogItem(exceptionId, assetName, status, slaDeadline));
                }
            }

            log.info("Backlog loaded: count={}", items.size());
            return new BacklogDto(items);
        } catch (DashboardException e) {
            throw e;
        } catch (Exception e) {
            log.error("Failed to fetch backlog", e);
            throw new DashboardException("Failed to fetch backlog", e);
        }
    }
}
