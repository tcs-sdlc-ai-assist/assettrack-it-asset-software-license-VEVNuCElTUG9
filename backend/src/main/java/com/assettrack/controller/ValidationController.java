package com.assettrack.controller;

import com.assettrack.dto.ValidationResultDto;
import com.assettrack.service.ValidationService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/validation")
public class ValidationController {

    private final ValidationService validationService;

    public ValidationController(ValidationService validationService) {
        this.validationService = validationService;
    }

    @PostMapping("/run")
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE')")
    public ResponseEntity<ValidationResultDto> runValidation() {
        ValidationResultDto result = validationService.runValidation();
        return ResponseEntity.ok(result);
    }
}
