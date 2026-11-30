import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export const Filters = () => fetchData(API_ENDPOINTS.FILTERS.ALL);
export const getProductById = (id) => fetchData(API_ENDPOINTS.PRODUCTS.GET_BY_ID(id));
export const fetchCarousels = () => fetchData(API_ENDPOINTS.CAROUSELS.ALL);

export const saveCarousels = (formData) => postData(API_ENDPOINTS.CAROUSELS.ADD, formData, true);
export const updateProduct = (formData) => postData(API_ENDPOINTS.PRODUCTS.UPDATE, formData, true);
export const removeProduct = (id) => postData(API_ENDPOINTS.PRODUCTS.REMOVE(id), {});
