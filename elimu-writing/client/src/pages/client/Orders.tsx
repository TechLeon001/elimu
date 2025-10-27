import React, { useEffect, useState } from 'react';
import { fetchOrders } from '../../services/api';
import { Order } from '../../types';

const Orders: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getOrders = async () => {
            try {
                const response = await fetchOrders();
                setOrders(response);
            } catch (err) {
                setError('Failed to fetch orders');
            } finally {
                setLoading(false);
            }
        };

        getOrders();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h1>Your Orders</h1>
            <ul>
                {orders.map(order => (
                    <li key={order.id}>
                        <h2>Order #{order.id}</h2>
                        <p>Status: {order.status}</p>
                        <p>Total: ${order.total}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Orders;