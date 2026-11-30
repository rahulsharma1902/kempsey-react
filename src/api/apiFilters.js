import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export const Filters = () => fetchData(API_ENDPOINTS.FILTERS.ALL);
export const getFilterById = (id) => fetchData(API_ENDPOINTS.FILTERS.GET_BY_ID(id));
export const getFilterByCategory = (slug) => fetchData(API_ENDPOINTS.FILTERS.GET_BY_CATEGORY(slug));

export const addFilter = (formData) => postData(API_ENDPOINTS.FILTERS.ADD, formData, true);
export const updateFilter = (formData) => postData(API_ENDPOINTS.FILTERS.UPDATE, formData, true);
export const removeFilter = (id) => postData(API_ENDPOINTS.FILTERS.REMOVE(id), {});
