package com.assettrack.repository;

import com.assettrack.model.Asset;
import com.assettrack.model.AssetStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AssetRepository extends JpaRepository<Asset, Long> {

    List<Asset> findByStatus(AssetStatus status);

    List<Asset> findByPolicyId(Long policyId);

    @Query("SELECT a FROM Asset a WHERE a.renewalDate < :date AND a.status = 'ACTIVE'")
    List<Asset> findOverdueRenewals(@Param("date") LocalDate date);
}
