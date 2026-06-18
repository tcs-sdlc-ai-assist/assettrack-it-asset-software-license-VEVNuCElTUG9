package com.assettrack.dto;

import java.util.List;

public record ValidationRecordDto(
        Long recordId,
        String assetName,
        String serial,
        String confidence,
        List<String> exceptions
) {
}
