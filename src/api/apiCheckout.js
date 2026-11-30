import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export const getCartById = (tempId) => fetchData(API_ENDPOINTS.CARTS.GET_BY_TEMP_ID(tempId));
export const Carts = () => fetchData(API_ENDPOINTS.CARTS.ALL);
export const removeCart = (id) => fetchData(API_ENDPOINTS.CARTS.REMOVE(id));
export const checkout = (formData) => postData(API_ENDPOINTS.CHECKOUT.SUBMIT, formData, true);
