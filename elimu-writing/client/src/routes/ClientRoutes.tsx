import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import ClientDashboard from '../pages/client/Dashboard';
import ClientOrders from '../pages/client/Orders';

const ClientRoutes: React.FC = () => {
    return (
        <Router>
            <Switch>
                <Route path="/client/dashboard" component={ClientDashboard} />
                <Route path="/client/orders" component={ClientOrders} />
            </Switch>
        </Router>
    );
};

export default ClientRoutes;