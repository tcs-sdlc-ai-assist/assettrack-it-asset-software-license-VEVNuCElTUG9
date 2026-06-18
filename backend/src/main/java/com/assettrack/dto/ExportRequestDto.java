package com.assettrack.dto;

import jakarta.validation.constraints.NotBlank;

import java.util.Map;

public record ExportRequestDto(
        @NotBlank String recordType,
        Map<String, String> filters,
        @NotBlank String format
) {
}
