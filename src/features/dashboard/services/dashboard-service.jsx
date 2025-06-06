import api from '../../../core/interceptors/axiosInterceptor';

export const fetchDashboardStats = async () => {
  try {
    const res = await api.get("/api/v1/dashboard/stats");
    return res.data;
  } catch (err) {
    console.error('Dashboard stats fetch error:', err);
    return { success: false, message: err.message };
  }
};
