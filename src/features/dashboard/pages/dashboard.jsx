import React, { useState, useEffect } from 'react';
import { fetchDashboardStats } from '../services/dashboard-service';
import DashboardCards from '../components/dashboard-card';
import OrderChart from '../components/order-chart';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getStats = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchDashboardStats();
        if (res.success) {
          setStats(res);
        } else {
          setError(res.message || 'Failed to fetch dashboard data');
        }
      } catch (err) {
        setError('Network error occurred');
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    getStats();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-center bg-gray-100 min-h-screen">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <span className="ml-3 text-dropdownTextPrimary">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center bg-gray-100 min-h-screen">
        <div className="text-red-500 mb-4">Error: {error}</div>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-10 space-y-6 px-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>
   
      </div>
      
      <DashboardCards stats={stats} />
      {stats?.chart && <OrderChart chart={stats.chart} />}
    </div>
  );
};

export default Dashboard;
