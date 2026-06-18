package com.assettrack.listener;

import com.assettrack.service.AuditLogService;

import org.springframework.context.ApplicationContext;
import org.springframework.stereotype.Component;

@Component
public class AuditEntityListener {

    private final ApplicationContext applicationContext;
    private AuditLogService auditLogService;

    public AuditEntityListener(ApplicationContext applicationContext) {
        this.applicationContext = applicationContext;
    }

    private AuditLogService getAuditLogService() {
        if (auditLogService == null) {
            auditLogService = applicationContext.getBean(AuditLogService.class);
        }
        return auditLogService;
    }

    public void logCreate(String username, String entity, Long entityId, String details) {
        getAuditLogService().appendLog(username, "CREATE", entity, entityId, details);
    }

    public void logUpdate(String username, String entity, Long entityId, String details) {
        getAuditLogService().appendLog(username, "UPDATE", entity, entityId, details);
    }

    public void logDelete(String username, String entity, Long entityId, String details) {
        getAuditLogService().appendLog(username, "DELETE", entity, entityId, details);
    }
}
