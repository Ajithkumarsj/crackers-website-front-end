import api from '../../../core/interceptors/axiosInterceptor';

// Fetch all products
export const fetchProducts = async () => {
  try {
    const response = await api.get('/api/v1/product/get');
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw new Error("Unable to fetch products");
  }
};

// Fetch product by ID
export const fetchProductById = async (id) => {
  try {
    const response = await api.get(`/api/v1/product/gets/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product by ID (${id}):`, error);
    throw new Error("Unable to fetch product details");
  }
};

// Add new product
export const addProduct = async (formData) => {
  try {
    const response = await api.post('/api/v1/product/add', formData, {
     
    });
    return response.data; 
  } catch (error) {
    console.error("Error adding product:", error);
    throw new Error("Unable to add product");
  }
};

// Update product
export const updateProduct = async (id, formData) => {
  try {
    const response = await api.put(`/api/v1/product/update/${id}`, formData, {
      // Don't set Content-Type for FormData, axios will handle it
    });
    return response.data;
  } catch (error) {
    console.error(`Error updating product (${id}):`, error);
    throw new Error("Unable to update product");
  }
};

// Delete product
export const deleteProduct = async (id) => {
  try {
    await api.delete(`/api/v1/product/delete/${id}`);
  } catch (error) {
    console.error(`Error deleting product (${id}):`, error);
    throw new Error("Unable to delete product");
  }
};

// Fetch categories
export const fetchCategories = async () => {
  try {
    const response = await api.get('/api/v1/category/get');
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};
