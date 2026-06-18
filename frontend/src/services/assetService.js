import api from './api';

/**
 * Fetch all assets.
 * @returns {Promise<Array>} list of asset objects
 */
export const getAssets = async () => {
  const response = await api.get('/api/assets');
  return response.data;
};

/**
 * Fetch a single asset by ID.
 * @param {string|number} id - asset identifier
 * @returns {Promise<Object>} asset object
 */
export const getAsset = async (id) => {
  const response = await api.get(`/api/assets/${id}`);
  return response.data;
};

/**
 * Create a new asset.
 * @param {Object} data - asset payload
 * @returns {Promise<Object>} created asset
 */
export const createAsset = async (data) => {
  const response = await api.post('/api/assets', data);
  return response.data;
};

/**
 * Update an existing asset.
 * @param {string|number} id - asset identifier
 * @param {Object} data - updated asset payload
 * @returns {Promise<Object>} updated asset
 */
export const updateAsset = async (id, data) => {
  const response = await api.put(`/api/assets/${id}`, data);
  return response.data;
};

/**
 * Delete an asset by ID.
 * @param {string|number} id - asset identifier
 * @returns {Promise<Object>} deletion confirmation
 */
export const deleteAsset = async (id) => {
  const response = await api.delete(`/api/assets/${id}`);
  return response.data;
};
