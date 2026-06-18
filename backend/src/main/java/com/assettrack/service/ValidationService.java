package com.assettrack.service;

import com.assettrack.dto.ValidationRecordDto;
import com.assettrack.dto.ValidationResultDto;
import com.assettrack.model.ExceptionRecord;
import com.assettrack.model.InventoryRecord;
import com.assettrack.model.LicensePolicy;
import com.assettrack.repository.ExceptionRecordRepository;
import com.assettrack.repository.InventoryRecordRepository;
import com.assettrack.repository.PolicyRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;

@Service
public class ValidationService {

    private final InventoryRecordRepository inventoryRecordRepository;
    private final PolicyRepository policyRepository;
    private final ExceptionRecordRepository exceptionRecordRepository;

    public ValidationService(InventoryRecordRepository inventoryRecordRepository,
                             PolicyRepository policyRepository,
                             ExceptionRecordRepository exceptionRecordRepository) {
        this.inventoryRecordRepository = inventoryRecordRepository;
        this.policyRepository = policyRepository;
        this.exceptionRecordRepository = exceptionRecordRepository;
    }

    @Transactional
    public ValidationResultDto runValidation() {
        List<InventoryRecord> pendingRecords = inventoryRecordRepository.findAll()
                .stream()
                .filter(r -> "PENDING".equals(r.getStatus()))
                .toList();

        List<LicensePolicy> allPolicies = policyRepository.findAll();

        int highConfidence = 0;
        int mediumConfidence = 0;
        int lowConfidence = 0;
        List<ValidationRecordDto> recordDtos = new ArrayList<>();

        for (InventoryRecord record : pendingRecords) {
            String assetName = record.getAssetName();
            List<String> exceptions = new ArrayList<>();
            String confidence;

            LicensePolicy exactMatch = null;
            LicensePolicy partialMatch = null;

            for (LicensePolicy policy : allPolicies) {
                if (policy.getName().equalsIgnoreCase(assetName)) {
                    exactMatch = policy;
                    break;
                } else if (policy.getName().toLowerCase().contains(assetName.toLowerCase())
                        || assetName.toLowerCase().contains(policy.getName().toLowerCase())) {
                    partialMatch = policy;
                }
            }

            if (exactMatch != null) {
                long assetCount = countAssetsForPolicy(exactMatch);
                if (assetCount < exactMatch.getSeatLimit()) {
                    confidence = "HIGH";
                    highConfidence++;
                } else {
                    confidence = "LOW";
                    lowConfidence++;
                    exceptions.add("SEAT_OVERAGE");
                    createExceptionRecord(record, "SEAT_OVERAGE");
                }
            } else if (partialMatch != null) {
                confidence = "MEDIUM";
                mediumConfidence++;
            } else {
                confidence = "LOW";
                lowConfidence++;
                exceptions.add("NO_MATCHING_POLICY");
                createExceptionRecord(record, "NO_MATCHING_POLICY");
            }

            record.setStatus("VALIDATED");
            record.setValidatedAt(Instant.now());
            inventoryRecordRepository.save(record);

            recordDtos.add(new ValidationRecordDto(
                    record.getId(),
                    record.getAssetName(),
                    record.getSerial(),
                    confidence,
                    exceptions
            ));
        }

        return new ValidationResultDto(
                pendingRecords.size(),
                highConfidence,
                mediumConfidence,
                lowConfidence,
                recordDtos
        );
    }

    private long countAssetsForPolicy(LicensePolicy policy) {
        return policy.getAssets().size();
    }

    private void createExceptionRecord(InventoryRecord record, String exceptionType) {
        Instant slaDeadline = Instant.now().plus(72, ChronoUnit.HOURS);
        ExceptionRecord exceptionRecord = new ExceptionRecord(exceptionType, slaDeadline, record);
        exceptionRecordRepository.save(exceptionRecord);
    }
}
