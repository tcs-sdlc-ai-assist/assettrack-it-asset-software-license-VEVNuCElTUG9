import api from './api';

/**
 * Fetch all policies.
 * @returns {Promise<Array>} list of policy objects
 */
export const getPolicies = async () => {
  const response = await api.get('/api/policies');
  return response.data;
};

/**
 * Fetch a single policy by ID.
 * @param {string|number} id - policy identifier
 * @returns {Promise<Object>} policy object
 */
export const getPolicy = async (id) => {
  const response = await api.get(`/api/policies/${id}`);
  return response.data;
};

/**
 * Create a new policy.
 * @param {Object} data - policy payload
 * @returns {Promise<Object>} created policy
 */
export const createPolicy = async (data) => {
  const response = await api.post('/api/policies', data);
  return response.data;
};

/**
 * Update an existing policy.
 * @param {string|number} id - policy identifier
 * @param {Object} data - updated policy payload
 * @returns {Promise<Object>} updated policy
 */
export const updatePolicy = async (id, data) => {
  const response = await api.put(`/api/policies/${id}`, data);
  return response.data;
};

/**
 * Delete a policy by ID.
 * @param {string|number} id - policy identifier
 * @returns {Promise<Object>} deletion confirmation
 */
export const deletePolicy = async (id) => {
  const response = await api.delete(`/api/policies/${id}`);
  return response.data;
};

/**
 * Fetch version history for a policy.
 * @param {string|number} id - policy identifier
 * @returns {Promise<Array>} list of policy version objects
 */
export const getPolicyVersions = async (id) => {
  const response = await api.get(`/api/policies/${id}/versions`);
  return response.data;
};
