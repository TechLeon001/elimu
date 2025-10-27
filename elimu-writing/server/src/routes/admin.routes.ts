import { Router } from 'express';
import { getUsers, createUser, updateUser, deleteUser, getOrders, updateOrderStatus } from '../controllers/admin.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// User management routes
router.get('/users', authMiddleware, getUsers);
router.post('/users', authMiddleware, createUser);
router.put('/users/:id', authMiddleware, updateUser);
router.delete('/users/:id', authMiddleware, deleteUser);

// Order management routes
router.get('/orders', authMiddleware, getOrders);
router.put('/orders/:id/status', authMiddleware, updateOrderStatus);

export default router;