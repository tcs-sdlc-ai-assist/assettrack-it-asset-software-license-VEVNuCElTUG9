package com.assettrack.dto.dashboard;

import java.util.List;

public record OverdueRenewalsDto(
        List<OverdueAssetItem> overdueAssets
) {
}
