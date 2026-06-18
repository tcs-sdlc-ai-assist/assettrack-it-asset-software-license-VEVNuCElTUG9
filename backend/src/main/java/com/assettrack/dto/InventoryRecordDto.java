package com.assettrack.dto;

import java.time.Instant;

public record InventoryRecordDto(
        Long id,
        String uploadId,
        String assetName,
        String serial,
        String owner,
        String status,
        Instant validatedAt,
        Instant createdAt
) {
}
