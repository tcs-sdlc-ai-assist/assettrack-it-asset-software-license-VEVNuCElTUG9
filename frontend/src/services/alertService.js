import api from './api';

/**
 * Fetch all unread alerts.
 * @returns {Promise<Array>} list of unread alert objects
 */
export const getUnreadAlerts = async () => {
  const response = await api.get('/api/alerts/unread');
  return response.data;
};

/**
 * Mark one or more alerts as read.
 * @param {Array<string|number>} alertIds - list of alert identifiers to mark as read
 * @returns {Promise<Object>} confirmation result
 */
export const markAsRead = async (alertIds) => {
  const response = await api.post('/api/alerts/mark-read', { alertIds });
  return response.data;
};
