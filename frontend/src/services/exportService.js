import api from './api';

/**
 * Generate and download an export file.
 * @param {Object} data - export configuration payload
 * @returns {Promise<void>}
 */
export const generateExport = async (data) => {
  const response = await api.post('/api/export', data, {
    responseType: 'blob',
  });

  const blob = response.data;
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;

  // Extract filename from Content-Disposition header if available
  const disposition = response.headers['content-disposition'];
  let filename = 'export';
  if (disposition) {
    const match = disposition.match(/filename="?([^";\n]+)"?/);
    if (match && match[1]) {
      filename = match[1];
    }
  }

  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
