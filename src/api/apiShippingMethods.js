import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export const ShippingMethods = () => fetchData(API_ENDPOINTS.SHIPPING.ALL);
export const ShippingMethodCart = () => fetchData(API_ENDPOINTS.SHIPPING.CART);
export const getShippingMethodById = (id) => fetchData(API_ENDPOINTS.SHIPPING.GET_BY_ID(id));
export const getFilterByCategory = (slug) => fetchData(API_ENDPOINTS.SHIPPING.GET_FILTER_BY_CATEGORY(slug));

export const addShippingMethod = (formData) => postData(API_ENDPOINTS.SHIPPING.ADD, formData, true);
export const removeShippingMethod = (id) => postData(API_ENDPOINTS.SHIPPING.REMOVE(id), {});
