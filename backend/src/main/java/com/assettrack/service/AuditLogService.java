package com.assettrack.service;

import com.assettrack.dto.AuditLogDto;
import com.assettrack.dto.AuditLogPageResponse;
import com.assettrack.model.AuditLog;
import com.assettrack.repository.AuditLogRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    public AuditLogService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    @Transactional
    public void appendLog(String username, String action, String entity, Long entityId, String details) {
        AuditLog log = new AuditLog(username, action, entity, entityId, details);
        auditLogRepository.save(log);
    }

    @Transactional(readOnly = true)
    public AuditLogPageResponse fetchLogs(String username, String action, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("timestamp").descending());

        Page<AuditLog> resultPage;
        if (username != null && !username.isBlank() || action != null && !action.isBlank()) {
            String usernameFilter = (username != null && !username.isBlank()) ? username : "";
            String actionFilter = (action != null && !action.isBlank()) ? action : "";
            resultPage = auditLogRepository.findByUsernameContainingIgnoreCaseAndActionContainingIgnoreCase(
                    usernameFilter, actionFilter, pageable);
        } else {
            resultPage = auditLogRepository.findAll(pageable);
        }

        List<AuditLogDto> logs = resultPage.getContent().stream()
                .map(this::toDto)
                .toList();

        return new AuditLogPageResponse(logs, resultPage.getTotalElements(), page, size);
    }

    private AuditLogDto toDto(AuditLog log) {
        return new AuditLogDto(
                log.getId(),
                log.getUsername(),
                log.getAction(),
                log.getEntity(),
                log.getEntityId(),
                log.getTimestamp(),
                log.getDetails()
        );
    }
}
