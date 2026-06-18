package com.assettrack.service;

import com.assettrack.dto.PolicyDto;
import com.assettrack.dto.PolicyResponseDto;
import com.assettrack.dto.PolicyVersionDto;
import com.assettrack.exception.ResourceNotFoundException;
import com.assettrack.model.LicensePolicy;
import com.assettrack.model.PolicyVersion;
import com.assettrack.repository.PolicyRepository;
import com.assettrack.repository.PolicyVersionRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class PolicyService {

    private final PolicyRepository policyRepository;
    private final PolicyVersionRepository policyVersionRepository;

    public PolicyService(PolicyRepository policyRepository, PolicyVersionRepository policyVersionRepository) {
        this.policyRepository = policyRepository;
        this.policyVersionRepository = policyVersionRepository;
    }

    @Transactional(readOnly = true)
    public List<PolicyResponseDto> getAllPolicies() {
        return policyRepository.findAll()
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public PolicyResponseDto getPolicyById(Long id) {
        LicensePolicy policy = policyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Policy", "id", id));
        return toResponseDto(policy);
    }

    @Transactional
    public PolicyResponseDto createPolicy(PolicyDto dto) {
        LicensePolicy policy = new LicensePolicy(
                dto.name(),
                dto.seatLimit(),
                dto.renewalWindowDays(),
                dto.exemptions()
        );
        LicensePolicy saved = policyRepository.save(policy);

        PolicyVersion initialVersion = new PolicyVersion(
                1,
                "Initial policy creation",
                "system",
                Instant.now(),
                saved
        );
        policyVersionRepository.save(initialVersion);

        return toResponseDto(saved);
    }

    @Transactional
    public PolicyResponseDto updatePolicy(Long id, PolicyDto dto) {
        LicensePolicy policy = policyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Policy", "id", id));

        policy.setName(dto.name());
        policy.setSeatLimit(dto.seatLimit());
        policy.setRenewalWindowDays(dto.renewalWindowDays());
        policy.setExemptions(dto.exemptions());

        LicensePolicy updated = policyRepository.save(policy);

        Integer latestVersion = policyVersionRepository
                .findTopByPolicyIdOrderByVersionDesc(id)
                .map(PolicyVersion::getVersion)
                .orElse(0);

        PolicyVersion newVersion = new PolicyVersion(
                latestVersion + 1,
                "Policy updated: name=" + dto.name() + ", seatLimit=" + dto.seatLimit(),
                "system",
                Instant.now(),
                updated
        );
        policyVersionRepository.save(newVersion);

        return toResponseDto(updated);
    }

    @Transactional
    public void deletePolicy(Long id) {
        if (!policyRepository.existsById(id)) {
            throw new ResourceNotFoundException("Policy", "id", id);
        }
        policyRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public List<PolicyVersionDto> getPolicyVersions(Long policyId) {
        if (!policyRepository.existsById(policyId)) {
            throw new ResourceNotFoundException("Policy", "id", policyId);
        }
        return policyVersionRepository.findByPolicyIdOrderByVersionDesc(policyId)
                .stream()
                .map(this::toVersionDto)
                .toList();
    }

    private PolicyResponseDto toResponseDto(LicensePolicy policy) {
        return new PolicyResponseDto(
                policy.getId(),
                policy.getName(),
                policy.getSeatLimit(),
                policy.getRenewalWindowDays(),
                policy.getExemptions(),
                policy.getCreatedAt(),
                policy.getUpdatedAt()
        );
    }

    private PolicyVersionDto toVersionDto(PolicyVersion version) {
        return new PolicyVersionDto(
                version.getId(),
                version.getPolicy().getId(),
                version.getVersion(),
                version.getChangeSummary(),
                version.getChangedBy(),
                version.getChangedAt()
        );
    }
}
