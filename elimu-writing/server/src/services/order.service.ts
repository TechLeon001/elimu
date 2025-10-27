import { Order } from '../models/Order';
import { User } from '../models/User';

export const createOrder = async (orderData) => {
    const order = new Order(orderData);
    return await order.save();
};

export const getOrderById = async (orderId) => {
    return await Order.findById(orderId).populate('user');
};

export const getOrdersByUserId = async (userId) => {
    return await Order.find({ user: userId }).populate('user');
};

export const updateOrderStatus = async (orderId, status) => {
    return await Order.findByIdAndUpdate(orderId, { status }, { new: true });
};

export const deleteOrder = async (orderId) => {
    return await Order.findByIdAndDelete(orderId);
};