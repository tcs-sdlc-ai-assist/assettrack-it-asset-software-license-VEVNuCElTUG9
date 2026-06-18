package com.assettrack.controller;

import com.assettrack.dto.dashboard.BacklogDto;
import com.assettrack.dto.dashboard.ComplianceDto;
import com.assettrack.dto.dashboard.ExceptionTrendsDto;
import com.assettrack.dto.dashboard.OverdueRenewalsDto;
import com.assettrack.dto.dashboard.SlaMetricsDto;
import com.assettrack.service.DashboardService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/compliance")
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE')")
    public ResponseEntity<ComplianceDto> getComplianceData() {
        ComplianceDto data = dashboardService.getComplianceData();
        return ResponseEntity.ok(data);
    }

    @GetMapping("/renewals/overdue")
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE')")
    public ResponseEntity<OverdueRenewalsDto> getOverdueRenewals() {
        OverdueRenewalsDto data = dashboardService.getOverdueRenewals();
        return ResponseEntity.ok(data);
    }

    @GetMapping("/exceptions/trends")
    @PreAuthorize("hasAnyRole('COMPLIANCE')")
    public ResponseEntity<ExceptionTrendsDto> getExceptionTrends() {
        ExceptionTrendsDto data = dashboardService.getExceptionTrends();
        return ResponseEntity.ok(data);
    }

    @GetMapping("/sla-metrics")
    @PreAuthorize("hasAnyRole('COMPLIANCE','ITOPS')")
    public ResponseEntity<SlaMetricsDto> getSlaMetrics() {
        SlaMetricsDto data = dashboardService.getSlaMetrics();
        return ResponseEntity.ok(data);
    }

    @GetMapping("/backlog")
    @PreAuthorize("hasAnyRole('ITOPS')")
    public ResponseEntity<BacklogDto> getBacklog() {
        BacklogDto data = dashboardService.getBacklog();
        return ResponseEntity.ok(data);
    }
}
