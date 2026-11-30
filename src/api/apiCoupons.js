import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export const Coupons = () => fetchData(API_ENDPOINTS.COUPONS.ALL);
export const getFilterById = (id) => fetchData(API_ENDPOINTS.COUPONS.GET_BY_ID(id));
export const getFilterByCategory = (slug) => fetchData(API_ENDPOINTS.COUPONS.GET_BY_CATEGORY(slug));

export const applyCoupon = (formData) => postData(API_ENDPOINTS.COUPONS.APPLY, formData, true);
export const addCoupon = (formData) => postData(API_ENDPOINTS.COUPONS.ADD, formData, true);
export const updateFilter = (formData) => postData(API_ENDPOINTS.COUPONS.UPDATE, formData, true);
export const removeCoupon = (id) => postData(API_ENDPOINTS.COUPONS.REMOVE(id), {});
