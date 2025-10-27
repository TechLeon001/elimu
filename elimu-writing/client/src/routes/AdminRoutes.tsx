import React from 'react';
import { Route, Redirect, Switch } from 'react-router-dom';
import Dashboard from '../pages/admin/Dashboard';
import Users from '../pages/admin/Users';
import { useAuth } from '../contexts/AuthContext';

const AdminRoutes = () => {
    const { user } = useAuth();

    return (
        <Switch>
            {user && user.role === 'admin' ? (
                <>
                    <Route path="/admin/dashboard" component={Dashboard} />
                    <Route path="/admin/users" component={Users} />
                </>
            ) : (
                <Redirect to="/login" />
            )}
        </Switch>
    );
};

export default AdminRoutes;