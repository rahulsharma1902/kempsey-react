import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export { fetchData };

export const activeParentCategories = () => fetchData(API_ENDPOINTS.CATEGORIES.ACTIVE_PARENT);
export const parentCategories = () => fetchData(API_ENDPOINTS.CATEGORIES.PARENT);
export const childCategories = () => fetchData(API_ENDPOINTS.CATEGORIES.CHILD);
export const categories = () => fetchData(API_ENDPOINTS.CATEGORIES.ALL);
export const getCategoryById = (id) => fetchData(API_ENDPOINTS.CATEGORIES.GET_BY_ID(id));

export const addCategory = (formData) => postData(API_ENDPOINTS.CATEGORIES.ADD, formData, true);
export const removeCategory = (id) => postData(API_ENDPOINTS.CATEGORIES.REMOVE(id), {});
