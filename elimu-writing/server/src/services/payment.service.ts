import { Payment } from '../models/Payment';
import { Order } from '../models/Order';
import { User } from '../models/User';
import { PaymentGateway } from '../utils/paymentGateway'; // hypothetical payment gateway utility
import { BadRequestError } from '../middlewares/error.middleware';

export class PaymentService {
    async createPayment(orderId: string, userId: string, paymentDetails: any) {
        const order = await Order.findById(orderId);
        if (!order) {
            throw new BadRequestError('Order not found');
        }

        const user = await User.findById(userId);
        if (!user) {
            throw new BadRequestError('User not found');
        }

        const payment = new Payment({
            orderId,
            userId,
            amount: order.totalAmount,
            status: 'pending',
            paymentDetails,
        });

        await payment.save();

        // Integrate with payment gateway
        const paymentResponse = await PaymentGateway.processPayment(payment);
        if (paymentResponse.success) {
            payment.status = 'completed';
            await payment.save();
            return payment;
        } else {
            payment.status = 'failed';
            await payment.save();
            throw new BadRequestError('Payment processing failed');
        }
    }

    async getPaymentById(paymentId: string) {
        const payment = await Payment.findById(paymentId);
        if (!payment) {
            throw new BadRequestError('Payment not found');
        }
        return payment;
    }

    async getPaymentsByUserId(userId: string) {
        const payments = await Payment.find({ userId });
        return payments;
    }
}