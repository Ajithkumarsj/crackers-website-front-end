import api from '../../../core/interceptors/axiosInterceptor';


export const fetchCategories = async () => {
  try {
    const response = await api.get('/api/v1/category/get');
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

export const addCategory = async (name) => {
  try {
    const response = await api.post('/api/v1/category/add', { name });
    return response.data;
  } catch (error) {
    console.error('Error adding category:', error);
    throw error;
  }
};

export const updateCategory = async (id, name) => {
  try {
    const response = await api.put(`${'/api/v1/category/update'}/${id}`, { name });
    return response.data;
  } catch (error) {
    console.error('Error updating category:', error);
    throw error;
  }
};

export const deleteCategory = async (id) => {
  try {
    const response = await api.delete(`/api/v1/category/delete/${id}`);
    return response.data;
  } catch (error) {
    // ✅ Extract backend error message, if available
    const message =
      error.response?.data?.message || "Error deleting category.";
    console.error("Error deleting category:", message);
    throw new Error(message); // frontend can show this message (e.g. in Swal)
  }
};


export const fetchCategoryById = async (id) => {
  try {
    const response = await api.get(`/api/v1/category/gets/${id}`);
    return response.data; 
  } catch (error) {
    console.error('Error fetching category by ID:', error);
    throw error;
  }
};