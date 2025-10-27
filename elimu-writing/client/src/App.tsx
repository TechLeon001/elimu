import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import AdminRoutes from './routes/AdminRoutes';
import ClientRoutes from './routes/ClientRoutes';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <AdminRoutes />
        <ClientRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;