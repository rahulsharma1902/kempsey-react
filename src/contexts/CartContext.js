import { createContext, useState, useEffect } from 'react';
import apiClient from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';

const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  const fetchCartCount = async () => {
    const tempId = localStorage.getItem('user_temp_id') || '';
    const form = new FormData();
    form.append('tempId', tempId);
    try {
        const response = await apiClient.get(API_ENDPOINTS.CARTS.COUNT, {
            form,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        // const response = await apiClient.post('/cart/count', form);
        console.log(response);
        // setCartCount(response.data.count);
    } catch (error) {
      console.error('Error fetching cart count:', error);
    }
  };

  useEffect(() => {
    fetchCartCount();
  }, []);

  return (
    <CartContext.Provider value={{ cartCount, fetchCartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export { CartContext, CartProvider };
