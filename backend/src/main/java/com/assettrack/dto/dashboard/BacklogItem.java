package com.assettrack.dto.dashboard;

import java.time.Instant;

public record BacklogItem(
        Long exceptionId,
        String assetName,
        String status,
        Instant slaDeadline
) {
}
