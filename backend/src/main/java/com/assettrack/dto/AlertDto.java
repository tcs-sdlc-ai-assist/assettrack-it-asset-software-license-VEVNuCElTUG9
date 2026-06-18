package com.assettrack.dto;

import java.time.Instant;

public record AlertDto(
        Long id,
        String message,
        Instant createdAt,
        Boolean read
) {
}
