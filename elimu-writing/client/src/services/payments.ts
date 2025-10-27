import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const createPayment = async (paymentData) => {
    try {
        const response = await axios.post(`${API_URL}/payments`, paymentData);
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Payment processing failed');
    }
};

export const getPaymentStatus = async (paymentId) => {
    try {
        const response = await axios.get(`${API_URL}/payments/${paymentId}`);
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Failed to retrieve payment status');
    }
};