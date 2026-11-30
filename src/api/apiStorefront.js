import { fetchData, postData } from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

export const homecontent = () => fetchData(API_ENDPOINTS.STOREFRONT.HOME_CONTENT);
export const aboutuscontent = () => fetchData(API_ENDPOINTS.STOREFRONT.ABOUT_US_CONTENT);
export const sitecontent = () => fetchData(API_ENDPOINTS.STOREFRONT.SITE_CONTENT);
export const customerservicecontent = () => fetchData(API_ENDPOINTS.STOREFRONT.CUSTOMER_SERVICE_CONTENT);
export const workshopcontent = () => fetchData(API_ENDPOINTS.STOREFRONT.WORKSHOP_CONTENT);
export const contactuscontent = () => fetchData(API_ENDPOINTS.STOREFRONT.CONTACT_US_CONTENT);

export const getProductById = (id) => fetchData(API_ENDPOINTS.PRODUCTS.GET_BY_ID(id));
export const products = () => fetchData(API_ENDPOINTS.PRODUCTS.ALL);

export const faqcontent = () => fetchData(API_ENDPOINTS.STOREFRONT.FAQ_CONTENT);
export const Faqcategories = () => fetchData(API_ENDPOINTS.STOREFRONT.FAQ_CATEGORIES);  
export const getfaqcategoryId = (id) => fetchData(API_ENDPOINTS.STOREFRONT.GET_FAQ_CATEGORY_BY_ID(id));
export const Faqs = () => fetchData(API_ENDPOINTS.STOREFRONT.FAQS);
export const getfaqId = (id) => fetchData(API_ENDPOINTS.STOREFRONT.GET_FAQ_BY_ID(id));

export const removeFaq = (id) => postData(API_ENDPOINTS.STOREFRONT.REMOVE_FAQ(id), {});
export const removeFaqCategory = (id) => postData(API_ENDPOINTS.STOREFRONT.REMOVE_FAQ_CATEGORY(id), {});

export const addHomeContent = (formData) => postData(API_ENDPOINTS.STOREFRONT.ADD_HOME_CONTENT, formData, true);
export const addAboutUsContent = (formData) => postData(API_ENDPOINTS.STOREFRONT.ADD_ABOUT_US_CONTENT, formData, true);
export const addStoreContent = (formData) => postData(API_ENDPOINTS.STOREFRONT.ADD_STORE_CONTENT, formData, true);
export const addcustomerservicecontent = (formData) => postData(API_ENDPOINTS.STOREFRONT.ADD_CUSTOMER_SERVICE_CONTENT, formData, true);
export const addfaqcontent = (formData) => postData(API_ENDPOINTS.STOREFRONT.ADD_FAQ_CONTENT, formData, true);
export const addworkshopcontent = (formData) => postData(API_ENDPOINTS.STOREFRONT.ADD_WORKSHOP_CONTENT, formData, true);
export const addcontactuscontent = (formData) => postData(API_ENDPOINTS.STOREFRONT.ADD_CONTACT_US_CONTENT, formData, true);

export const addfaqcategory = (formData) => postData(API_ENDPOINTS.STOREFRONT.ADD_FAQ_CATEGORY, formData, true);
export const addfaq = (formData) => postData(API_ENDPOINTS.STOREFRONT.ADD_FAQ, formData, true);

export const updateProduct = (formData) => postData(API_ENDPOINTS.PRODUCTS.UPDATE, formData, true);
export const removeProduct = (id) => postData(API_ENDPOINTS.PRODUCTS.REMOVE(id), {});
