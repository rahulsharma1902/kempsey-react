import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export { fetchData };

export const Brands = () => fetchData(API_ENDPOINTS.BRANDS.ALL);
export const getBrandById = (id) => fetchData(API_ENDPOINTS.BRANDS.GET_BY_ID(id));
export const addBrand = (formData) => postData(API_ENDPOINTS.BRANDS.ADD, formData, true);
export const removeBrand = (id) => postData(API_ENDPOINTS.BRANDS.REMOVE(id), {});
