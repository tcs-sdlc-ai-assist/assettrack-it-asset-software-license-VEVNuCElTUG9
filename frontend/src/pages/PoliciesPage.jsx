import React, { useState, useEffect, useCallback } from 'react';
import { useToast } from '../components/common/ToastProvider';
import { Button } from '../components/common/Button';
import { Alert } from '../components/common/Alert';
import { Modal } from '../components/common/Modal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { PlusIcon } from '../components/common/icons';
import { PolicyTable } from '../components/PolicyTable';
import { PolicyForm } from '../components/PolicyForm';
import { PolicyVersionHistory } from '../components/PolicyVersionHistory';
import * as policyService from '../services/policyService';

export default function PoliciesPage() {
  const { addToast } = useToast();

  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [historyTarget, setHistoryTarget] = useState(null);

  const fetchPolicies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await policyService.getPolicies();
      setPolicies(data);
    } catch (err) {
      setError(err.message || 'Failed to load policies');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPolicies();
  }, [fetchPolicies]);

  const handleAdd = () => {
    setEditingPolicy(null);
    setFormOpen(true);
  };

  const handleEdit = (policy) => {
    setEditingPolicy(policy);
    setFormOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingPolicy(null);
  };

  const handleFormSubmit = async (formData) => {
    setSubmitting(true);
    try {
      if (editingPolicy) {
        await policyService.updatePolicy(editingPolicy.id, formData);
        addToast('Policy updated successfully', 'success');
      } else {
        await policyService.createPolicy(formData);
        addToast('Policy created successfully', 'success');
      }
      handleFormClose();
      await fetchPolicies();
    } catch (err) {
      addToast(err.message || 'Failed to save policy', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClick = (policy) => {
    setDeleteTarget(policy);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await policyService.deletePolicy(deleteTarget.id);
      addToast('Policy deleted successfully', 'success');
      setDeleteTarget(null);
      await fetchPolicies();
    } catch (err) {
      addToast(err.message || 'Failed to delete policy', 'error');
      setDeleteTarget(null);
    }
  };

  const handleViewHistory = (policy) => {
    setHistoryTarget(policy);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Policies</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Manage compliance policies for your software assets
          </p>
        </div>
        <Button variant="primary" size="md" onClick={handleAdd}>
          <PlusIcon className="h-4 w-4" />
          Add Policy
        </Button>
      </div>

      {error && (
        <Alert
          variant="error"
          title="Error loading policies"
          dismissible
          onDismiss={() => setError(null)}
        >
          {error}
        </Alert>
      )}

      <PolicyTable
        policies={policies}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        onViewHistory={handleViewHistory}
      />

      <Modal
        isOpen={formOpen}
        onClose={handleFormClose}
        title={editingPolicy ? 'Edit Policy' : 'Add Policy'}
        size="lg"
      >
        <PolicyForm
          policy={editingPolicy}
          onSubmit={handleFormSubmit}
          onCancel={handleFormClose}
          loading={submitting}
        />
      </Modal>

      <ConfirmDialog
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Policy"
        message={`Are you sure you want to delete "${deleteTarget?.name || ''}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />

      <Modal
        isOpen={historyTarget !== null}
        onClose={() => setHistoryTarget(null)}
        title={`Version History — ${historyTarget?.name || ''}`}
        size="lg"
      >
        {historyTarget && (
          <PolicyVersionHistory
            policyId={historyTarget.id}
            policyName={historyTarget.name}
          />
        )}
      </Modal>
    </div>
  );
}
