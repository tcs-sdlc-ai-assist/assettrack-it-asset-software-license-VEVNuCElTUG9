package com.assettrack.repository;

import com.assettrack.model.InventoryRecord;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InventoryRecordRepository extends JpaRepository<InventoryRecord, Long> {

    List<InventoryRecord> findByUploadId(String uploadId);

    boolean existsBySerial(String serial);

    Optional<InventoryRecord> findBySerial(String serial);
}
