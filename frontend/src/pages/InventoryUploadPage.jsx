import React, { useState, useCallback } from 'react';
import { InventoryDropzone } from '../components/InventoryDropzone';
import { InventoryPreviewTable } from '../components/InventoryPreviewTable';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Alert } from '../components/common/Alert';
import { useToast } from '../components/common/ToastProvider';
import { uploadInventory, getPreview } from '../services/inventoryService';

export default function InventoryUploadPage() {
  const { addToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [records, setRecords] = useState([]);
  const [uploadComplete, setUploadComplete] = useState(false);

  const handleUpload = useCallback(async (file) => {
    setLoading(true);
    setError(null);
    setRecords([]);
    setUploadComplete(false);

    try {
      const uploadResult = await uploadInventory(file);
      const uploadId = uploadResult.uploadId;

      const previewData = await getPreview(uploadId);
      const previewRecords = previewData.records || previewData.data || [];

      setRecords(previewRecords);
      setUploadComplete(true);

      const total = previewRecords.length;
      const newCount = previewRecords.filter((r) => r.isNew || r.status === 'NEW').length;
      const duplicates = previewRecords.filter((r) => r.isDuplicate || r.status === 'DUPLICATE').length;

      addToast(
        `Upload complete — ${total} total, ${newCount} new, ${duplicates} duplicates`,
        'success'
      );
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        'An error occurred while uploading the inventory file.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">
          Inventory Upload
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Upload a CSV file containing inventory records for processing and
          validation.
        </p>
      </div>

      {error && (
        <Alert
          variant="error"
          title="Upload Failed"
          dismissible
          onDismiss={() => setError(null)}
        >
          {error}
        </Alert>
      )}

      <InventoryDropzone
        onUpload={handleUpload}
        loading={loading}
        disabled={loading}
      />

      {loading && (
        <div className="flex flex-col items-center gap-2 py-8">
          <LoadingSpinner size="lg" />
          <p className="text-sm text-neutral-500">
            Processing inventory file…
          </p>
        </div>
      )}

      {uploadComplete && !loading && records.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-neutral-800">
            Upload Preview
          </h2>
          <InventoryPreviewTable records={records} loading={false} />
        </div>
      )}
    </div>
  );
}
