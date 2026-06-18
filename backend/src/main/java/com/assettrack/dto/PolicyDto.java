package com.assettrack.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record PolicyDto(
        @NotBlank String name,
        @NotNull @Positive Integer seatLimit,
        @NotNull @Positive Integer renewalWindowDays,
        String exemptions
) {
}
