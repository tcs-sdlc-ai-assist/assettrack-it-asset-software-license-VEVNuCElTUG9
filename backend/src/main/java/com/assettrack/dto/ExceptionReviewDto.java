package com.assettrack.dto;

import jakarta.validation.constraints.NotNull;

public record ExceptionReviewDto(
        @NotNull String status,
        String justification
) {
}
