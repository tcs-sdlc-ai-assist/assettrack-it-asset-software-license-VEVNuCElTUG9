package com.assettrack.controller;

import com.assettrack.dto.InventoryRecordDto;
import com.assettrack.dto.InventoryUploadResultDto;
import com.assettrack.service.InventoryService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
public class InventoryController {

    private final InventoryService inventoryService;

    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @PostMapping("/upload")
    @PreAuthorize("hasAnyRole('MANAGER','ITOPS')")
    public ResponseEntity<InventoryUploadResultDto> uploadInventory(
            @RequestParam("file") MultipartFile file) {
        InventoryUploadResultDto result = inventoryService.uploadInventory(file);
        return ResponseEntity.status(HttpStatus.CREATED).body(result);
    }

    @GetMapping("/preview")
    @PreAuthorize("hasAnyRole('MANAGER','ITOPS','COMPLIANCE')")
    public ResponseEntity<List<InventoryRecordDto>> getPreview(@RequestParam String uploadId) {
        List<InventoryRecordDto> records = inventoryService.getPreview(uploadId);
        return ResponseEntity.ok(records);
    }
}
