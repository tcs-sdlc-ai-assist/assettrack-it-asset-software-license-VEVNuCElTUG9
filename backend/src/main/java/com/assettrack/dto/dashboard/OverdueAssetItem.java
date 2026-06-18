package com.assettrack.dto.dashboard;

import java.time.LocalDate;

public record OverdueAssetItem(
        Long assetId,
        String assetName,
        LocalDate renewalDate,
        int daysOverdue,
        String ownerTeam
) {
}
