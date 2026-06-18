package com.assettrack.dto;

import java.time.Instant;
import java.time.LocalDate;

public record AssetResponseDto(
        Long id,
        String name,
        String category,
        String owningTeam,
        LocalDate renewalDate,
        Long policyId,
        String status,
        Instant createdAt,
        Instant updatedAt
) {
}
