package com.assettrack.controller;

import com.assettrack.dto.AssetDto;
import com.assettrack.dto.AssetResponseDto;
import com.assettrack.service.AssetService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/assets")
public class AssetController {

    private final AssetService assetService;

    public AssetController(AssetService assetService) {
        this.assetService = assetService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE','ITOPS','SPONSOR')")
    public ResponseEntity<List<AssetResponseDto>> getAllAssets() {
        List<AssetResponseDto> assets = assetService.getAllAssets();
        return ResponseEntity.ok(assets);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('MANAGER','ITOPS')")
    public ResponseEntity<AssetResponseDto> createAsset(@Valid @RequestBody AssetDto dto) {
        AssetResponseDto created = assetService.createAsset(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE','ITOPS','SPONSOR')")
    public ResponseEntity<AssetResponseDto> getAssetById(@PathVariable Long id) {
        AssetResponseDto asset = assetService.getAssetById(id);
        return ResponseEntity.ok(asset);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER','ITOPS')")
    public ResponseEntity<AssetResponseDto> updateAsset(@PathVariable Long id,
                                                        @Valid @RequestBody AssetDto dto) {
        AssetResponseDto updated = assetService.updateAsset(id, dto);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER')")
    public ResponseEntity<Void> deleteAsset(@PathVariable Long id) {
        assetService.deleteAsset(id);
        return ResponseEntity.noContent().build();
    }
}
