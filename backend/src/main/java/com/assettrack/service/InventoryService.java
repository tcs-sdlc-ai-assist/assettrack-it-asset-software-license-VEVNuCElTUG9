package com.assettrack.service;

import com.assettrack.dto.InventoryRecordDto;
import com.assettrack.dto.InventoryUploadResultDto;
import com.assettrack.model.InventoryRecord;
import com.assettrack.repository.InventoryRecordRepository;

import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.UUID;

@Service
public class InventoryService {

    private final InventoryRecordRepository inventoryRecordRepository;

    public InventoryService(InventoryRecordRepository inventoryRecordRepository) {
        this.inventoryRecordRepository = inventoryRecordRepository;
    }

    @Transactional
    public InventoryUploadResultDto uploadInventory(MultipartFile file) {
        String uploadId = UUID.randomUUID().toString();
        int totalRecords = 0;
        int newRecords = 0;
        int duplicateRecords = 0;

        try (BufferedReader reader = new BufferedReader(
                new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8));
             CSVParser csvParser = new CSVParser(reader,
                     CSVFormat.DEFAULT.builder().setHeader().setSkipHeaderRecord(true).build())) {

            for (CSVRecord csvRecord : csvParser) {
                totalRecords++;
                String assetName = csvRecord.get("asset_name").trim();
                String serial = csvRecord.get("serial").trim();
                String owner = csvRecord.get("owner").trim();

                if (inventoryRecordRepository.existsBySerial(serial)) {
                    duplicateRecords++;
                    continue;
                }

                InventoryRecord record = new InventoryRecord(uploadId, assetName, serial, owner);
                inventoryRecordRepository.save(record);
                newRecords++;
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to parse CSV file: " + e.getMessage(), e);
        }

        return new InventoryUploadResultDto(uploadId, totalRecords, newRecords, duplicateRecords);
    }

    @Transactional(readOnly = true)
    public List<InventoryRecordDto> getPreview(String uploadId) {
        return inventoryRecordRepository.findByUploadId(uploadId)
                .stream()
                .map(this::toDto)
                .toList();
    }

    private InventoryRecordDto toDto(InventoryRecord record) {
        return new InventoryRecordDto(
                record.getId(),
                record.getUploadId(),
                record.getAssetName(),
                record.getSerial(),
                record.getOwner(),
                record.getStatus(),
                record.getValidatedAt(),
                record.getCreatedAt()
        );
    }
}
