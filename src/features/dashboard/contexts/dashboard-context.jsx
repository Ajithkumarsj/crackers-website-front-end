import React, { createContext, useState, useEffect } from "react";
import { fetchDashboardStats } from "../services/dashboard-service";

export const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getStats = async () => {
      setLoading(true);
      const res = await fetchDashboardStats();
      if (res.success) setStats(res);
      setLoading(false);
    };
    getStats();
  }, []);

  return (
    <DashboardContext.Provider value={{ stats, loading }}>
      {children}
    </DashboardContext.Provider>
  );
};
