package com.assettrack.dto.dashboard;

import java.util.List;

public record BacklogDto(
        List<BacklogItem> backlogItems
) {
}
