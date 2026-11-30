import React, { createContext, useState } from 'react';
import apiClient from '../utils/apiClient';
import { API_ENDPOINTS } from '../utils/apiEndpoints';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const logout = async () => {
        try {
            await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT, {});
            setUser(null);
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            toast.dismiss(); // Dismiss all previous toasters
            // toast.success('Logout successful!');
        } catch (error) {
            console.error('Logout failed:', error);
            toast.dismiss(); // Dismiss all previous toasters
            toast.error('Logout failed');
        }
    };
    const register = async (data) => {
        try {
            const response = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, data, {
                headers: { 'Content-Type': 'application/json' }
            });
            const userData = response.data;
            toast.success(response.data.message);
            return userData;
        } catch (error) {
            console.error(error);
            throw new Error(error.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    );
};
