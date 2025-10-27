import React from 'react';
import { useEffect, useState } from 'react';
import { fetchAnalyticsData, fetchOrders } from '../../services/api';

const Dashboard: React.FC = () => {
    const [analytics, setAnalytics] = useState(null);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const getData = async () => {
            const analyticsData = await fetchAnalyticsData();
            const ordersData = await fetchOrders();
            setAnalytics(analyticsData);
            setOrders(ordersData);
        };
        getData();
    }, []);

    return (
        <div>
            <h1>Admin Dashboard</h1>
            {analytics && (
                <div>
                    <h2>Analytics Overview</h2>
                    <p>Total Orders: {analytics.totalOrders}</p>
                    <p>Total Revenue: ${analytics.totalRevenue}</p>
                </div>
            )}
            <h2>Order Management</h2>
            <ul>
                {orders.map(order => (
                    <li key={order.id}>
                        Order ID: {order.id} - Status: {order.status}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Dashboard;