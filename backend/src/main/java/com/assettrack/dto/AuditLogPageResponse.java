package com.assettrack.dto;

import java.util.List;

public record AuditLogPageResponse(
        List<AuditLogDto> logs,
        long total,
        int page,
        int size
) {
}
