package com.assettrack.controller;

import com.assettrack.dto.ExportRequestDto;
import com.assettrack.service.ExportService;

import jakarta.validation.Valid;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/export")
public class ExportController {

    private final ExportService exportService;

    public ExportController(ExportService exportService) {
        this.exportService = exportService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE','ITOPS','SPONSOR')")
    public ResponseEntity<byte[]> generateExport(@Valid @RequestBody ExportRequestDto request) {
        byte[] data = exportService.generateExport(request);

        String format = request.format().toLowerCase();
        String contentType;
        String filename;

        if ("csv".equals(format)) {
            contentType = "text/csv";
            filename = "export.csv";
        } else {
            contentType = "application/json";
            filename = "export.json";
        }

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .contentType(MediaType.parseMediaType(contentType))
                .body(data);
    }
}
