package com.assettrack.repository;

import com.assettrack.model.Alert;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlertRepository extends JpaRepository<Alert, Long> {

    List<Alert> findByUsernameAndReadFalseOrderByCreatedAtDesc(String username);

    List<Alert> findByIdInAndUsername(List<Long> ids, String username);
}
