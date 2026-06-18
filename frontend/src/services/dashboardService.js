import api from './api';

/**
 * Fetch compliance summary data.
 * @returns {Promise<Object>} compliance metrics
 */
export const getCompliance = async () => {
  const response = await api.get('/api/dashboard/compliance');
  return response.data;
};

/**
 * Fetch overdue renewal items.
 * @returns {Promise<Array>} list of overdue renewals
 */
export const getOverdueRenewals = async () => {
  const response = await api.get('/api/dashboard/renewals/overdue');
  return response.data;
};

/**
 * Fetch exception trend data.
 * @returns {Promise<Object>} exception trend metrics
 */
export const getExceptionTrends = async () => {
  const response = await api.get('/api/dashboard/exceptions/trends');
  return response.data;
};

/**
 * Fetch SLA metrics.
 * @returns {Promise<Object>} SLA performance data
 */
export const getSlaMetrics = async () => {
  const response = await api.get('/api/dashboard/sla-metrics');
  return response.data;
};

/**
 * Fetch backlog summary.
 * @returns {Promise<Object>} backlog data
 */
export const getBacklog = async () => {
  const response = await api.get('/api/dashboard/backlog');
  return response.data;
};
