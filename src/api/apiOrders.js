import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export const Orders = () => fetchData(API_ENDPOINTS.ORDERS.ALL);
export const getStoreById = (id) => fetchData(API_ENDPOINTS.ORDERS.GET_STORE(id));
export const completeBooking = (id) => fetchData(API_ENDPOINTS.ORDERS.COMPLETE_BOOKING(id));
export const removeBooking = (id) => fetchData(API_ENDPOINTS.ORDERS.REMOVE_BOOKING(id));
export const addBooking = (formData) => postData(API_ENDPOINTS.ORDERS.ADD_BOOKING, formData, true);
