package com.assettrack.dto;

import java.time.Instant;

public record AuditLogDto(
        Long id,
        String username,
        String action,
        String entity,
        Long entityId,
        Instant timestamp,
        String details
) {
}
