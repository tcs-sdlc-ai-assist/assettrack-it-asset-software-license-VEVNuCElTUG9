package com.assettrack.dto;

import java.time.Instant;

public record PolicyResponseDto(
        Long id,
        String name,
        Integer seatLimit,
        Integer renewalWindowDays,
        String exemptions,
        Instant createdAt,
        Instant updatedAt
) {
}
