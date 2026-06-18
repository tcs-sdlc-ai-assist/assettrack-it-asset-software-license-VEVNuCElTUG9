package com.assettrack.dto;

import java.time.Instant;

public record PolicyVersionDto(
        Long id,
        Long policyId,
        Integer version,
        String changeSummary,
        String changedBy,
        Instant changedAt
) {
}
