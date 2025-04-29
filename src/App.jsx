import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './features/auth/contexts/auth-adminlogin-context';
import { UserAuthProvider } from './features/auth/contexts/user-context'

import AppRoutes from './routes/app-routes';
import './index.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <UserAuthProvider>
          <AppRoutes />
        </UserAuthProvider>
      </AuthProvider>

    </Router>
  );
}

export default App;