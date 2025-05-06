import api from '../../../core/interceptors/axiosInterceptor';


export const fetchCompanies = async () => {
  try {
    const response = await api.get('/api/v1/settings/get');
    return response.data;
  } catch (error) {
    console.error('Error fetching current header:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch header');
  }
};


export const fetchCompanyById = async (id) => {
  try {
    const response = await api.get(`/api/v1/settings/gets/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching header by ID:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch header by ID');
  }
};


export const addCompany = async (title, logo) => {
  try {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("logo", logo);

    const response = await api.post('/api/v1/settings/add', formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.error('Error creating header:', error);
    throw new Error(error.response?.data?.message || 'Failed to create header');
  }
};


export const updateCompany = async (id, title, logo) => {
  try {
    const formData = new FormData();
    formData.append("title", title);
    if (logo) {
      formData.append("logo", logo);
    }

    const response = await api.put(`/api/v1/settings/update/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.error('Error updating header:', error);
    throw new Error(error.response?.data?.message || 'Failed to update header');
  }
};


export const deleteCompany = async (id) => {
  try {
    const response = await api.delete(`/api/v1/settings/delete/${id}`);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || 'Failed to delete header';
    console.error('Error deleting header:', message);
    throw new Error(message);
  }
};
