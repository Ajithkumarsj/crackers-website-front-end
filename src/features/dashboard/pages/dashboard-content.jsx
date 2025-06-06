import React from 'react';
import Dashboard from './dashboard';
import { DashboardProvider } from '../contexts/dashboard-context';

const DashboardContent = () => {
  return (
    <DashboardProvider>
      <Dashboard />
    </DashboardProvider>
  );
}
export default DashboardContent;