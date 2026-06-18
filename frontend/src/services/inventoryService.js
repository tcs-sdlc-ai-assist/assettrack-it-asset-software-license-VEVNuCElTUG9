import api from './api';

/**
 * Upload an inventory file.
 * @param {File} file - the file to upload
 * @returns {Promise<Object>} upload result (includes uploadId)
 */
export const uploadInventory = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/api/inventory/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

/**
 * Fetch a preview of an uploaded inventory.
 * @param {string} uploadId - identifier returned from uploadInventory
 * @returns {Promise<Object>} preview data
 */
export const getPreview = async (uploadId) => {
  const response = await api.get('/api/inventory/preview', {
    params: { uploadId },
  });
  return response.data;
};
