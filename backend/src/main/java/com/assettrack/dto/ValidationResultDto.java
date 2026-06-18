package com.assettrack.dto;

import java.util.List;

public record ValidationResultDto(
        Integer totalValidated,
        Integer highConfidence,
        Integer mediumConfidence,
        Integer lowConfidence,
        List<ValidationRecordDto> records
) {
}
