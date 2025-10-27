import axios from 'axios';

const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Example API call to register a user
export const registerUser = async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
};

// Example API call to login a user
export const loginUser = async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
};

// Example API call to fetch orders for a client
export const fetchClientOrders = async (userId) => {
    const response = await api.get(`/client/orders/${userId}`);
    return response.data;
};

// Example API call to fetch users for admin
export const fetchUsers = async () => {
    const response = await api.get('/admin/users');
    return response.data;
};

// Example API call to create a new order
export const createOrder = async (orderData) => {
    const response = await api.post('/client/orders', orderData);
    return response.data;
};

export default api;