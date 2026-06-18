package com.assettrack.repository;

import com.assettrack.model.AuditLog;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {

    Page<AuditLog> findByUsernameContainingIgnoreCaseAndActionContainingIgnoreCase(
            String username, String action, Pageable pageable);

    Page<AuditLog> findAll(Pageable pageable);
}
