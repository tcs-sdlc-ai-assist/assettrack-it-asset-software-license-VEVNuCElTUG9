package com.assettrack.dto;

import jakarta.validation.constraints.NotNull;

import java.util.List;

public record MarkReadRequestDto(
        @NotNull List<Long> alertIds
) {
}
