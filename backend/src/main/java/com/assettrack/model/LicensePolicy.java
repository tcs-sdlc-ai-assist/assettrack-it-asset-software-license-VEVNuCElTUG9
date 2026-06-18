package com.assettrack.model;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Entity
@Table(name = "license_policies")
public class LicensePolicy {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false)
    private Integer seatLimit;

    @Column(nullable = false)
    private Integer renewalWindowDays;

    @Column(columnDefinition = "TEXT")
    private String exemptions;

    @CreationTimestamp
    @Column(updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    private Instant updatedAt;

    @OneToMany(mappedBy = "policy", fetch = FetchType.LAZY, cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    private List<Asset> assets = new ArrayList<>();

    @OneToMany(mappedBy = "policy", fetch = FetchType.LAZY, cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    private List<PolicyVersion> versions = new ArrayList<>();

    protected LicensePolicy() {
    }

    public LicensePolicy(String name, Integer seatLimit, Integer renewalWindowDays, String exemptions) {
        this.name = name;
        this.seatLimit = seatLimit;
        this.renewalWindowDays = renewalWindowDays;
        this.exemptions = exemptions;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Integer getSeatLimit() {
        return seatLimit;
    }

    public void setSeatLimit(Integer seatLimit) {
        this.seatLimit = seatLimit;
    }

    public Integer getRenewalWindowDays() {
        return renewalWindowDays;
    }

    public void setRenewalWindowDays(Integer renewalWindowDays) {
        this.renewalWindowDays = renewalWindowDays;
    }

    public String getExemptions() {
        return exemptions;
    }

    public void setExemptions(String exemptions) {
        this.exemptions = exemptions;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public List<Asset> getAssets() {
        return assets;
    }

    public void setAssets(List<Asset> assets) {
        this.assets = assets;
    }

    public List<PolicyVersion> getVersions() {
        return versions;
    }

    public void setVersions(List<PolicyVersion> versions) {
        this.versions = versions;
    }

    public void addAsset(Asset asset) {
        assets.add(asset);
        asset.setPolicy(this);
    }

    public void removeAsset(Asset asset) {
        assets.remove(asset);
        asset.setPolicy(null);
    }

    public void addVersion(PolicyVersion version) {
        versions.add(version);
        version.setPolicy(this);
    }

    public void removeVersion(PolicyVersion version) {
        versions.remove(version);
        version.setPolicy(null);
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        LicensePolicy that = (LicensePolicy) o;
        return id != null && Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return getClass().hashCode();
    }

    @Override
    public String toString() {
        return "LicensePolicy{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", seatLimit=" + seatLimit +
                ", renewalWindowDays=" + renewalWindowDays +
                '}';
    }
}
