import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export const Bookings = () => fetchData(API_ENDPOINTS.BOOKINGS.ALL);
export const getStoreById = (id) => fetchData(API_ENDPOINTS.BOOKINGS.GET_STORE(id));
export const completeBooking = (id) => fetchData(API_ENDPOINTS.BOOKINGS.COMPLETE(id));
export const removeBooking = (id) => fetchData(API_ENDPOINTS.BOOKINGS.REMOVE(id));
export const addBooking = (formData) => postData(API_ENDPOINTS.BOOKINGS.ADD, formData, true);
