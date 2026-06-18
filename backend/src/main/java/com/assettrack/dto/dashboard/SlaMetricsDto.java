package com.assettrack.dto.dashboard;

public record SlaMetricsDto(
        double avgReviewTimeHours,
        int exceptionsPending,
        int exceptionsResolved,
        int slaBreaches
) {
}
