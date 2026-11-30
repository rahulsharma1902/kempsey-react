import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export const Services = () => fetchData(API_ENDPOINTS.SERVICES.ALL);
export const getServiceById = (id) => fetchData(API_ENDPOINTS.SERVICES.GET_BY_ID(id));
export const getServiceTypeById = (id) => fetchData(API_ENDPOINTS.SERVICES.GET_TYPE_BY_ID(id));
export const getServiceTypes = (id) => fetchData(API_ENDPOINTS.SERVICES.GET_TYPES);
export const getServiceOptionById = (id) => fetchData(API_ENDPOINTS.SERVICES.GET_OPTION_BY_ID(id));
export const getServiceTypeByServiceId = (id) => fetchData(API_ENDPOINTS.SERVICES.GET_TYPES_BY_SERVICE_ID(id));

export const addService = (formData) => postData(API_ENDPOINTS.SERVICES.ADD, formData, true);
export const addServiceType = (formData) => postData(API_ENDPOINTS.SERVICES.ADD_TYPE, formData, true);
export const addServiceOption = (formData) => postData(API_ENDPOINTS.SERVICES.ADD_OPTION, formData, true);
export const fetchServiceTypes = (formData) => postData(API_ENDPOINTS.SERVICES.ADD_TYPE, formData, true);
export const getServiceTypesByArray = (formData) => postData(API_ENDPOINTS.SERVICES.GET_TYPES_BY_ARRAY, formData, true);

export const removeService = (id) => postData(API_ENDPOINTS.SERVICES.REMOVE(id), {});
export const removeServiceType = (id) => postData(API_ENDPOINTS.SERVICES.REMOVE_TYPE(id), {});
export const removeServiceOption = (id) => postData(API_ENDPOINTS.SERVICES.REMOVE_OPTION(id), {});
