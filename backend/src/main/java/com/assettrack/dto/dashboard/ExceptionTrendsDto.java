package com.assettrack.dto.dashboard;

import java.util.List;

public record ExceptionTrendsDto(
        List<TrendItem> trendData
) {
}
