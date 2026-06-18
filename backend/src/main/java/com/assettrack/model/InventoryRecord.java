package com.assettrack.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;
import java.util.Objects;

@Entity
@Table(name = "inventory_records")
public class InventoryRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String uploadId;

    @Column(nullable = false, length = 100)
    private String assetName;

    @Column(nullable = false, length = 100, unique = true)
    private String serial;

    @Column(nullable = false, length = 100)
    private String owner;

    @Column(nullable = false, length = 20)
    private String status = "PENDING";

    private Instant validatedAt;

    @CreationTimestamp
    @Column(updatable = false)
    private Instant createdAt;

    protected InventoryRecord() {
    }

    public InventoryRecord(String uploadId, String assetName, String serial, String owner) {
        this.uploadId = uploadId;
        this.assetName = assetName;
        this.serial = serial;
        this.owner = owner;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUploadId() {
        return uploadId;
    }

    public void setUploadId(String uploadId) {
        this.uploadId = uploadId;
    }

    public String getAssetName() {
        return assetName;
    }

    public void setAssetName(String assetName) {
        this.assetName = assetName;
    }

    public String getSerial() {
        return serial;
    }

    public void setSerial(String serial) {
        this.serial = serial;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Instant getValidatedAt() {
        return validatedAt;
    }

    public void setValidatedAt(Instant validatedAt) {
        this.validatedAt = validatedAt;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        InventoryRecord that = (InventoryRecord) o;
        return id != null && Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return getClass().hashCode();
    }

    @Override
    public String toString() {
        return "InventoryRecord{" +
                "id=" + id +
                ", uploadId='" + uploadId + '\'' +
                ", assetName='" + assetName + '\'' +
                ", serial='" + serial + '\'' +
                ", status='" + status + '\'' +
                '}';
    }
}
