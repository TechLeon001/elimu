import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="dashboard">
            <h1>Welcome to Elimu Writing, {user?.name}!</h1>
            <p>Your one-stop platform for academic writing services.</p>
            <div className="dashboard-links">
                <Link to="/client/orders">View Your Orders</Link>
                <Link to="/client/services">Explore Services</Link>
            </div>
        </div>
    );
};

export default Dashboard;