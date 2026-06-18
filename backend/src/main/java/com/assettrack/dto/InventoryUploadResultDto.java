package com.assettrack.dto;

public record InventoryUploadResultDto(
        String uploadId,
        Integer totalRecords,
        Integer newRecords,
        Integer duplicateRecords
) {
}
