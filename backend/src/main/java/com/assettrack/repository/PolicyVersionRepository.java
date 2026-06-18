package com.assettrack.repository;

import com.assettrack.model.PolicyVersion;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PolicyVersionRepository extends JpaRepository<PolicyVersion, Long> {

    List<PolicyVersion> findByPolicyIdOrderByVersionDesc(Long policyId);

    Optional<PolicyVersion> findTopByPolicyIdOrderByVersionDesc(Long policyId);
}
