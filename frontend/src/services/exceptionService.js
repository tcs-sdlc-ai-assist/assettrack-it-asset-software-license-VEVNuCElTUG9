import api from './api';

/**
 * Fetch exceptions, optionally filtered by status.
 * @param {string} [status] - optional status filter (e.g. 'pending', 'approved', 'rejected')
 * @returns {Promise<Array>} list of exception objects
 */
export const getExceptions = async (status) => {
  const params = {};
  if (status) {
    params.status = status;
  }

  const response = await api.get('/api/exceptions', { params });
  return response.data;
};

/**
 * Submit a review decision for an exception.
 * @param {string|number} id - exception identifier
 * @param {Object} data - review payload (e.g. { decision, comment })
 * @returns {Promise<Object>} review result
 */
export const reviewException = async (id, data) => {
  const response = await api.post(`/api/exceptions/${id}/review`, data);
  return response.data;
};
