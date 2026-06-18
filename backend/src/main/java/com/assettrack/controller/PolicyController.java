package com.assettrack.controller;

import com.assettrack.dto.PolicyDto;
import com.assettrack.dto.PolicyResponseDto;
import com.assettrack.dto.PolicyVersionDto;
import com.assettrack.service.PolicyService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/policies")
public class PolicyController {

    private final PolicyService policyService;

    public PolicyController(PolicyService policyService) {
        this.policyService = policyService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE','ITOPS','SPONSOR')")
    public ResponseEntity<List<PolicyResponseDto>> getAllPolicies() {
        List<PolicyResponseDto> policies = policyService.getAllPolicies();
        return ResponseEntity.ok(policies);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE')")
    public ResponseEntity<PolicyResponseDto> createPolicy(@Valid @RequestBody PolicyDto dto) {
        PolicyResponseDto created = policyService.createPolicy(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE','ITOPS','SPONSOR')")
    public ResponseEntity<PolicyResponseDto> getPolicyById(@PathVariable Long id) {
        PolicyResponseDto policy = policyService.getPolicyById(id);
        return ResponseEntity.ok(policy);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE')")
    public ResponseEntity<PolicyResponseDto> updatePolicy(@PathVariable Long id,
                                                          @Valid @RequestBody PolicyDto dto) {
        PolicyResponseDto updated = policyService.updatePolicy(id, dto);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER')")
    public ResponseEntity<Void> deletePolicy(@PathVariable Long id) {
        policyService.deletePolicy(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/versions")
    @PreAuthorize("hasAnyRole('MANAGER','COMPLIANCE','ITOPS','SPONSOR')")
    public ResponseEntity<List<PolicyVersionDto>> getPolicyVersions(@PathVariable Long id) {
        List<PolicyVersionDto> versions = policyService.getPolicyVersions(id);
        return ResponseEntity.ok(versions);
    }
}
