package com.assettrack.dto;

import java.util.List;

public record AlertsResponse(
        List<AlertDto> alerts
) {
}
