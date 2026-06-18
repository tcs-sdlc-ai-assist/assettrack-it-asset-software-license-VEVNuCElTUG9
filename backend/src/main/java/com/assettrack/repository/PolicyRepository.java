package com.assettrack.repository;

import com.assettrack.model.LicensePolicy;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PolicyRepository extends JpaRepository<LicensePolicy, Long> {
}
