import api from '../../../core/interceptors/axiosInterceptor';

export const fetchOrdersByDate = async (startDate, endDate) => {
  try {
    const response = await api.get('/api/v1/order/by-date', {
      params: { 
        startDate, 
        endDate 
      }
    });
    
    if (response.data.success) {
      return response.data.orders;
    } else {
      throw new Error(response.data.message || 'Failed to fetch orders');
    }
  } catch (error) {
    console.error('Error fetching orders by date:', error);
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to fetch orders'
    );
  }
};
