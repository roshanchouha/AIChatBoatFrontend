import apiClient from "./apiClient";

export const apiHandler = {
  create: async (url, payload, config = {}) => {
    const response = await apiClient.post(url, payload, config);
    return response.data;
  },
  read: async (url, config = {}) => {
    const response = await apiClient.get(url, config);
    return response.data;
  },
  update: async (url, payload, config = {}) => {
    const response = await apiClient.put(url, payload, config);
    return response.data;
  },
  patch: async (url, payload, config = {}) => {
    const response = await apiClient.patch(url, payload, config);
    return response.data;
  },
  remove: async (url, config = {}) => {
    const response = await apiClient.delete(url, config);
    return response.data;
  },
};

export default apiHandler;
