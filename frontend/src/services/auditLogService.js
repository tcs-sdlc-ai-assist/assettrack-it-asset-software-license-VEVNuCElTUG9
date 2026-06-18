import api from './api';

/**
 * Fetch audit logs with optional filters and pagination.
 * @param {Object} [params] - query parameters
 * @param {string} [params.username] - filter by username
 * @param {string} [params.action] - filter by action type
 * @param {number} [params.page] - page number
 * @param {number} [params.size] - page size
 * @returns {Promise<Object>} paginated audit log response
 */
export const getAuditLogs = async ({ username, action, page, size } = {}) => {
  const params = {};
  if (username) {
    params.username = username;
  }
  if (action) {
    params.action = action;
  }
  if (page !== undefined && page !== null) {
    params.page = page;
  }
  if (size !== undefined && size !== null) {
    params.size = size;
  }

  const response = await api.get('/api/audit/logs', { params });
  return response.data;
};
