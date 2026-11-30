import axios from 'axios';
import { API_BASE_URL } from './config';

/**
 * Pre-configured Axios instance with automatic authorization token attachment
 */
const apiClient = axios.create({
    baseURL: API_BASE_URL,
});

// Request interceptor to attach Bearer token automatically
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token && !config.headers.Authorization) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

/**
 * Generic GET helper compatible with existing codebase
 * @param {string} endpoint
 * @param {object} config
 */
export const fetchData = async (endpoint, config = {}) => {
    try {
        const response = await apiClient.get(endpoint, config);
        return response.data;
    } catch (error) {
        console.error('API GET Error:', error);
        const errorMessage = error.response?.data?.message || 'Failed to fetch data.';
        throw new Error(errorMessage);
    }
};

/**
 * Generic POST helper compatible with existing codebase
 * @param {string} endpoint
 * @param {any} data
 * @param {boolean} isMultipart
 * @param {object} customConfig
 */
export const postData = async (endpoint, data, isMultipart = false, customConfig = {}) => {
    try {
        const config = { ...customConfig };
        if (isMultipart) {
            config.headers = {
                ...config.headers,
                'Content-Type': 'multipart/form-data',
            };
        }
        const response = await apiClient.post(endpoint, data, config);
        return response.data;
    } catch (error) {
        console.error('API POST Error:', error);
        const errorMessage = error.response?.data?.message || 'Failed to perform action.';
        throw new Error(errorMessage);
    }
};

// Backward compatibility alias for any component referencing API_URL
export const API_URL = API_BASE_URL;

export default apiClient;
