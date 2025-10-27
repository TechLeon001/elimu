import { Request, Response } from 'express';
import { Order } from '../models/Order';
import { User } from '../models/User';
import { Payment } from '../models/Payment';
import { orderService } from '../services/order.service';
import { paymentService } from '../services/payment.service';

export const getClientDashboard = async (req: Request, res: Response) => {
    try {
        const userId = req.user.id;
        const orders = await orderService.getOrdersByUserId(userId);
        res.status(200).json({ orders });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching dashboard data', error });
    }
};

export const placeOrder = async (req: Request, res: Response) => {
    try {
        const { serviceId, details } = req.body;
        const userId = req.user.id;
        const order = await orderService.createOrder({ userId, serviceId, details });
        res.status(201).json({ order });
    } catch (error) {
        res.status(500).json({ message: 'Error placing order', error });
    }
};

export const getOrderHistory = async (req: Request, res: Response) => {
    try {
        const userId = req.user.id;
        const orders = await orderService.getOrdersByUserId(userId);
        res.status(200).json({ orders });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching order history', error });
    }
};

export const processPayment = async (req: Request, res: Response) => {
    try {
        const { orderId, paymentDetails } = req.body;
        const payment = await paymentService.processPayment(orderId, paymentDetails);
        res.status(200).json({ payment });
    } catch (error) {
        res.status(500).json({ message: 'Error processing payment', error });
    }
};