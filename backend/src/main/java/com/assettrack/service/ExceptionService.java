package com.assettrack.service;

import com.assettrack.dto.ExceptionResponseDto;
import com.assettrack.dto.ExceptionReviewDto;
import com.assettrack.exception.ResourceNotFoundException;
import com.assettrack.model.ExceptionRecord;
import com.assettrack.model.ExceptionStatus;
import com.assettrack.repository.ExceptionRecordRepository;
import com.assettrack.repository.InventoryRecordRepository;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class ExceptionService {

    private final ExceptionRecordRepository exceptionRecordRepository;
    private final InventoryRecordRepository inventoryRecordRepository;

    public ExceptionService(ExceptionRecordRepository exceptionRecordRepository,
                            InventoryRecordRepository inventoryRecordRepository) {
        this.exceptionRecordRepository = exceptionRecordRepository;
        this.inventoryRecordRepository = inventoryRecordRepository;
    }

    @Transactional(readOnly = true)
    public List<ExceptionResponseDto> getExceptions(String status) {
        List<ExceptionRecord> records;
        if (status != null && !status.isBlank()) {
            ExceptionStatus exceptionStatus = ExceptionStatus.valueOf(status.toUpperCase());
            records = exceptionRecordRepository.findByStatus(exceptionStatus);
        } else {
            records = exceptionRecordRepository.findAll();
        }

        return records.stream()
                .map(this::toResponseDto)
                .toList();
    }

    @Transactional
    public ExceptionResponseDto reviewException(Long id, ExceptionReviewDto dto) {
        ExceptionRecord exceptionRecord = exceptionRecordRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ExceptionRecord", "id", id));

        if (exceptionRecord.getStatus() != ExceptionStatus.PENDING) {
            throw new IllegalStateException(
                    "Only PENDING exceptions can be reviewed. Current status: " + exceptionRecord.getStatus());
        }

        ExceptionStatus newStatus = ExceptionStatus.valueOf(dto.status().toUpperCase());

        String username = "system";
        try {
            if (SecurityContextHolder.getContext().getAuthentication() != null
                    && SecurityContextHolder.getContext().getAuthentication().getName() != null) {
                username = SecurityContextHolder.getContext().getAuthentication().getName();
            }
        } catch (Exception ignored) {
            // Fall back to "system" if security context is unavailable
        }

        exceptionRecord.setStatus(newStatus);
        exceptionRecord.setReviewedBy(username);
        exceptionRecord.setReviewedAt(Instant.now());

        if (newStatus == ExceptionStatus.OVERRIDDEN && dto.justification() != null) {
            exceptionRecord.setJustification(dto.justification());
        }

        ExceptionRecord saved = exceptionRecordRepository.save(exceptionRecord);
        return toResponseDto(saved);
    }

    private ExceptionResponseDto toResponseDto(ExceptionRecord record) {
        String assetName = record.getRecord() != null ? record.getRecord().getAssetName() : null;
        Long recordId = record.getRecord() != null ? record.getRecord().getId() : null;

        return new ExceptionResponseDto(
                record.getId(),
                recordId,
                assetName,
                record.getExceptionType(),
                record.getStatus().name(),
                record.getSlaDeadline(),
                record.getJustification(),
                record.getReviewedBy(),
                record.getReviewedAt(),
                record.getCreatedAt()
        );
    }
}
