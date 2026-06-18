package com.assettrack.service;

import com.assettrack.dto.AssetDto;
import com.assettrack.dto.AssetResponseDto;
import com.assettrack.exception.ResourceNotFoundException;
import com.assettrack.model.Asset;
import com.assettrack.model.LicensePolicy;
import com.assettrack.repository.AssetRepository;
import com.assettrack.repository.PolicyRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AssetService {

    private final AssetRepository assetRepository;
    private final PolicyRepository policyRepository;

    public AssetService(AssetRepository assetRepository, PolicyRepository policyRepository) {
        this.assetRepository = assetRepository;
        this.policyRepository = policyRepository;
    }

    @Transactional(readOnly = true)
    public List<AssetResponseDto> getAllAssets() {
        return assetRepository.findAll()
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public AssetResponseDto getAssetById(Long id) {
        Asset asset = assetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Asset", "id", id));
        return toResponseDto(asset);
    }

    @Transactional
    public AssetResponseDto createAsset(AssetDto dto) {
        Asset asset = new Asset(
                dto.name(),
                dto.category(),
                dto.owningTeam(),
                dto.renewalDate()
        );

        if (dto.policyId() != null) {
            LicensePolicy policy = policyRepository.findById(dto.policyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Policy", "id", dto.policyId()));
            asset.setPolicy(policy);
        }

        Asset saved = assetRepository.save(asset);
        return toResponseDto(saved);
    }

    @Transactional
    public AssetResponseDto updateAsset(Long id, AssetDto dto) {
        Asset asset = assetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Asset", "id", id));

        asset.setName(dto.name());
        asset.setCategory(dto.category());
        asset.setOwningTeam(dto.owningTeam());
        asset.setRenewalDate(dto.renewalDate());

        if (dto.policyId() != null) {
            LicensePolicy policy = policyRepository.findById(dto.policyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Policy", "id", dto.policyId()));
            asset.setPolicy(policy);
        } else {
            asset.setPolicy(null);
        }

        Asset updated = assetRepository.save(asset);
        return toResponseDto(updated);
    }

    @Transactional
    public void deleteAsset(Long id) {
        if (!assetRepository.existsById(id)) {
            throw new ResourceNotFoundException("Asset", "id", id);
        }
        assetRepository.deleteById(id);
    }

    private AssetResponseDto toResponseDto(Asset asset) {
        Long policyId = asset.getPolicy() != null ? asset.getPolicy().getId() : null;
        return new AssetResponseDto(
                asset.getId(),
                asset.getName(),
                asset.getCategory(),
                asset.getOwningTeam(),
                asset.getRenewalDate(),
                policyId,
                asset.getStatus().name(),
                asset.getCreatedAt(),
                asset.getUpdatedAt()
        );
    }
}
