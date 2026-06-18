package com.assettrack.service;

import com.assettrack.dto.ExportRequestDto;
import com.assettrack.exception.ExportException;
import com.assettrack.model.Asset;
import com.assettrack.model.ExceptionRecord;
import com.assettrack.model.InventoryRecord;
import com.assettrack.repository.AssetRepository;
import com.assettrack.repository.ExceptionRecordRepository;
import com.assettrack.repository.InventoryRecordRepository;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVPrinter;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.OutputStreamWriter;
import java.nio.charset.StandardCharsets;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class ExportService {

    private final AssetRepository assetRepository;
    private final InventoryRecordRepository inventoryRecordRepository;
    private final ExceptionRecordRepository exceptionRecordRepository;
    private final ObjectMapper objectMapper;

    public ExportService(AssetRepository assetRepository,
                         InventoryRecordRepository inventoryRecordRepository,
                         ExceptionRecordRepository exceptionRecordRepository) {
        this.assetRepository = assetRepository;
        this.inventoryRecordRepository = inventoryRecordRepository;
        this.exceptionRecordRepository = exceptionRecordRepository;
        this.objectMapper = new ObjectMapper();
        this.objectMapper.registerModule(new JavaTimeModule());
        this.objectMapper.disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);
    }

    @Transactional(readOnly = true)
    public byte[] generateExport(ExportRequestDto request) {
        String recordType = request.recordType().toLowerCase();
        String format = request.format().toUpperCase();

        try {
            return switch (recordType) {
                case "assets" -> exportAssets(format);
                case "inventory" -> exportInventory(format);
                case "exceptions" -> exportExceptions(format);
                default -> throw new ExportException("Unsupported record type: " + request.recordType());
            };
        } catch (ExportException e) {
            throw e;
        } catch (Exception e) {
            throw new ExportException("Export failed: " + e.getMessage(), e);
        }
    }

    private byte[] exportAssets(String format) throws IOException {
        List<Asset> assets = assetRepository.findAll();
        List<Map<String, Object>> rows = assets.stream()
                .map(a -> {
                    Map<String, Object> row = new LinkedHashMap<>();
                    row.put("id", a.getId());
                    row.put("name", a.getName());
                    row.put("category", a.getCategory());
                    row.put("owningTeam", a.getOwningTeam());
                    row.put("renewalDate", a.getRenewalDate() != null ? a.getRenewalDate().toString() : "");
                    row.put("status", a.getStatus() != null ? a.getStatus().name() : "");
                    row.put("createdAt", a.getCreatedAt() != null ? a.getCreatedAt().toString() : "");
                    row.put("updatedAt", a.getUpdatedAt() != null ? a.getUpdatedAt().toString() : "");
                    return row;
                })
                .toList();

        String[] headers = {"id", "name", "category", "owningTeam", "renewalDate", "status", "createdAt", "updatedAt"};
        return formatOutput(rows, headers, format);
    }

    private byte[] exportInventory(String format) throws IOException {
        List<InventoryRecord> records = inventoryRecordRepository.findAll();
        List<Map<String, Object>> rows = records.stream()
                .map(r -> {
                    Map<String, Object> row = new LinkedHashMap<>();
                    row.put("id", r.getId());
                    row.put("uploadId", r.getUploadId());
                    row.put("assetName", r.getAssetName());
                    row.put("serial", r.getSerial());
                    row.put("owner", r.getOwner());
                    row.put("status", r.getStatus());
                    row.put("validatedAt", r.getValidatedAt() != null ? r.getValidatedAt().toString() : "");
                    row.put("createdAt", r.getCreatedAt() != null ? r.getCreatedAt().toString() : "");
                    return row;
                })
                .toList();

        String[] headers = {"id", "uploadId", "assetName", "serial", "owner", "status", "validatedAt", "createdAt"};
        return formatOutput(rows, headers, format);
    }

    private byte[] exportExceptions(String format) throws IOException {
        List<ExceptionRecord> records = exceptionRecordRepository.findAll();
        List<Map<String, Object>> rows = records.stream()
                .map(e -> {
                    Map<String, Object> row = new LinkedHashMap<>();
                    row.put("id", e.getId());
                    row.put("exceptionType", e.getExceptionType());
                    row.put("status", e.getStatus() != null ? e.getStatus().name() : "");
                    row.put("slaDeadline", e.getSlaDeadline() != null ? e.getSlaDeadline().toString() : "");
                    row.put("justification", e.getJustification() != null ? e.getJustification() : "");
                    row.put("reviewedBy", e.getReviewedBy() != null ? e.getReviewedBy() : "");
                    row.put("reviewedAt", e.getReviewedAt() != null ? e.getReviewedAt().toString() : "");
                    row.put("createdAt", e.getCreatedAt() != null ? e.getCreatedAt().toString() : "");
                    return row;
                })
                .toList();

        String[] headers = {"id", "exceptionType", "status", "slaDeadline", "justification", "reviewedBy", "reviewedAt", "createdAt"};
        return formatOutput(rows, headers, format);
    }

    private byte[] formatOutput(List<Map<String, Object>> rows, String[] headers, String format) throws IOException {
        return switch (format) {
            case "CSV" -> toCsv(rows, headers);
            case "JSON" -> toJson(rows);
            default -> throw new ExportException("Unsupported export format: " + format);
        };
    }

    private byte[] toCsv(List<Map<String, Object>> rows, String[] headers) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        try (OutputStreamWriter writer = new OutputStreamWriter(out, StandardCharsets.UTF_8);
             CSVPrinter printer = new CSVPrinter(writer, CSVFormat.DEFAULT.builder().setHeader(headers).build())) {
            for (Map<String, Object> row : rows) {
                Object[] values = new Object[headers.length];
                for (int i = 0; i < headers.length; i++) {
                    Object val = row.get(headers[i]);
                    values[i] = val != null ? val.toString() : "";
                }
                printer.printRecord(values);
            }
        }
        return out.toByteArray();
    }

    private byte[] toJson(List<Map<String, Object>> rows) throws IOException {
        return objectMapper.writeValueAsBytes(rows);
    }
}
