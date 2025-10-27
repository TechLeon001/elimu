import { Router } from 'express';
import { placeOrder, getOrders, getOrderById } from '../controllers/client.controller';

const router = Router();

// Route to place a new order
router.post('/orders', placeOrder);

// Route to get all orders for a client
router.get('/orders', getOrders);

// Route to get a specific order by ID
router.get('/orders/:id', getOrderById);

export default router;