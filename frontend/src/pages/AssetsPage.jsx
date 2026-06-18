import React, { useState, useEffect, useCallback } from 'react';
import { useToast } from '../components/common/ToastProvider';
import { Button } from '../components/common/Button';
import { Alert } from '../components/common/Alert';
import { Modal } from '../components/common/Modal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { PlusIcon } from '../components/common/icons';
import { AssetTable } from '../components/AssetTable';
import { AssetForm } from '../components/AssetForm';
import * as assetService from '../services/assetService';

export default function AssetsPage() {
  const { addToast } = useToast();

  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchAssets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await assetService.getAssets();
      setAssets(data);
    } catch (err) {
      setError(err.message || 'Failed to load assets');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAssets();
  }, [fetchAssets]);

  const handleAdd = () => {
    setEditingAsset(null);
    setFormOpen(true);
  };

  const handleEdit = (asset) => {
    setEditingAsset(asset);
    setFormOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingAsset(null);
  };

  const handleFormSubmit = async (formData) => {
    setSubmitting(true);
    try {
      if (editingAsset) {
        await assetService.updateAsset(editingAsset.id, formData);
        addToast('Asset updated successfully', 'success');
      } else {
        await assetService.createAsset(formData);
        addToast('Asset created successfully', 'success');
      }
      handleFormClose();
      await fetchAssets();
    } catch (err) {
      addToast(err.message || 'Failed to save asset', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClick = (asset) => {
    setDeleteTarget(asset);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await assetService.deleteAsset(deleteTarget.id);
      addToast('Asset deleted successfully', 'success');
      setDeleteTarget(null);
      await fetchAssets();
    } catch (err) {
      addToast(err.message || 'Failed to delete asset', 'error');
      setDeleteTarget(null);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Assets</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Manage your organization&apos;s software assets
          </p>
        </div>
        <Button variant="primary" size="md" onClick={handleAdd}>
          <PlusIcon className="h-4 w-4" />
          Add Asset
        </Button>
      </div>

      {error && (
        <Alert
          variant="error"
          title="Error loading assets"
          dismissible
          onDismiss={() => setError(null)}
        >
          {error}
        </Alert>
      )}

      <AssetTable
        assets={assets}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
      />

      <Modal
        isOpen={formOpen}
        onClose={handleFormClose}
        title={editingAsset ? 'Edit Asset' : 'Add Asset'}
        size="lg"
      >
        <AssetForm
          asset={editingAsset}
          onSubmit={handleFormSubmit}
          onCancel={handleFormClose}
          loading={submitting}
        />
      </Modal>

      <ConfirmDialog
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Asset"
        message={`Are you sure you want to delete "${deleteTarget?.name || ''}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
}
