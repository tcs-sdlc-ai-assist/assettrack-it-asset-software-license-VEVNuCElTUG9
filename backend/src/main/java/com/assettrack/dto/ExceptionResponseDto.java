package com.assettrack.dto;

import java.time.Instant;

public record ExceptionResponseDto(
        Long id,
        Long recordId,
        String assetName,
        String exceptionType,
        String status,
        Instant slaDeadline,
        String justification,
        String reviewedBy,
        Instant reviewedAt,
        Instant createdAt
) {
}
