import api from './api';

/**
 * Trigger a validation run.
 * @returns {Promise<Object>} validation result
 */
export const runValidation = async () => {
  const response = await api.post('/api/validation/run');
  return response.data;
};
