package com.assettrack.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public record AssetDto(
        @NotBlank String name,
        @NotBlank String category,
        @NotBlank String owningTeam,
        @NotNull LocalDate renewalDate,
        Long policyId
) {
}
