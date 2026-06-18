package com.assettrack.controller;

import com.assettrack.dto.AlertsResponse;
import com.assettrack.dto.MarkReadRequestDto;
import com.assettrack.dto.MarkReadResponse;
import com.assettrack.service.NotificationService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/alerts")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping("/unread")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<AlertsResponse> getUnreadAlerts() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        AlertsResponse response = notificationService.getUnreadAlerts(username);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/mark-read")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<MarkReadResponse> markAsRead(@Valid @RequestBody MarkReadRequestDto request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        MarkReadResponse response = notificationService.markAlertsAsRead(username, request.alertIds());
        return ResponseEntity.ok(response);
    }
}
