package com.assettrack.dto.dashboard;

import java.util.List;

public record ComplianceDto(
        double compliancePercent,
        int totalAssets,
        int compliantAssets,
        int nonCompliantAssets,
        List<ChartDataItem> chartData
) {
}
