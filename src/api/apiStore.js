import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export const Stores = () => fetchData(API_ENDPOINTS.STORES.ALL);
export const getStoreById = (id) => fetchData(API_ENDPOINTS.STORES.GET_BY_ID(id));

export const addStore = (formData) => postData(API_ENDPOINTS.STORES.ADD, formData, true);
export const removeService = (id) => postData(API_ENDPOINTS.STORES.REMOVE_SERVICE(id), {});
