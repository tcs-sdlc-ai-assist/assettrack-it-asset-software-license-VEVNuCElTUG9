package com.assettrack.dto;

import java.util.List;

public record MarkReadResponse(
        boolean success,
        List<Long> marked
) {
}
