package com.assettrack.service;

import com.assettrack.dto.AlertDto;
import com.assettrack.dto.AlertsResponse;
import com.assettrack.dto.MarkReadResponse;
import com.assettrack.model.Alert;
import com.assettrack.repository.AlertRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NotificationService {

    private final AlertRepository alertRepository;

    public NotificationService(AlertRepository alertRepository) {
        this.alertRepository = alertRepository;
    }

    @Transactional(readOnly = true)
    public AlertsResponse getUnreadAlerts(String username) {
        List<Alert> alerts = alertRepository.findByUsernameAndReadFalseOrderByCreatedAtDesc(username);

        List<AlertDto> dtos = alerts.stream()
                .map(this::toDto)
                .toList();

        return new AlertsResponse(dtos);
    }

    @Transactional
    public MarkReadResponse markAlertsAsRead(String username, List<Long> alertIds) {
        List<Alert> alerts = alertRepository.findByIdInAndUsername(alertIds, username);

        alerts.forEach(alert -> alert.setRead(true));
        alertRepository.saveAll(alerts);

        List<Long> markedIds = alerts.stream()
                .map(Alert::getId)
                .toList();

        return new MarkReadResponse(true, markedIds);
    }

    @Transactional
    public void createAlert(String username, String message) {
        Alert alert = new Alert(username, message);
        alertRepository.save(alert);
    }

    private AlertDto toDto(Alert alert) {
        return new AlertDto(
                alert.getId(),
                alert.getMessage(),
                alert.getCreatedAt(),
                alert.getRead()
        );
    }
}
