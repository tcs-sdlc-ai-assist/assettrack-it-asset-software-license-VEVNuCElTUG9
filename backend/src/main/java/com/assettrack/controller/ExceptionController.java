package com.assettrack.controller;

import com.assettrack.dto.ExceptionResponseDto;
import com.assettrack.dto.ExceptionReviewDto;
import com.assettrack.service.ExceptionService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/exceptions")
public class ExceptionController {

    private final ExceptionService exceptionService;

    public ExceptionController(ExceptionService exceptionService) {
        this.exceptionService = exceptionService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE','ITOPS')")
    public ResponseEntity<List<ExceptionResponseDto>> getExceptions(
            @RequestParam(required = false) String status) {
        List<ExceptionResponseDto> exceptions = exceptionService.getExceptions(status);
        return ResponseEntity.ok(exceptions);
    }

    @PostMapping("/{id}/review")
    @PreAuthorize("hasAnyRole('COMPLIANCE')")
    public ResponseEntity<ExceptionResponseDto> reviewException(
            @PathVariable Long id,
            @Valid @RequestBody ExceptionReviewDto dto) {
        ExceptionResponseDto reviewed = exceptionService.reviewException(id, dto);
        return ResponseEntity.ok(reviewed);
    }
}
