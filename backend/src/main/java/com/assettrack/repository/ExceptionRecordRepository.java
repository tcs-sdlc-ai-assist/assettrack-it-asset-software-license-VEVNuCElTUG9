package com.assettrack.repository;

import com.assettrack.model.ExceptionRecord;
import com.assettrack.model.ExceptionStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExceptionRecordRepository extends JpaRepository<ExceptionRecord, Long> {

    List<ExceptionRecord> findByStatus(ExceptionStatus status);

    List<ExceptionRecord> findByRecordId(Long recordId);

    @Query("SELECT e FROM ExceptionRecord e WHERE e.status = 'PENDING' ORDER BY e.slaDeadline ASC")
    List<ExceptionRecord> findPendingOrderBySlaDeadline();
}
