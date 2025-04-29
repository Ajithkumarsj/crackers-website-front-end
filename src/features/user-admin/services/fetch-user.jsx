import api from '../../../core/interceptors/axiosInterceptor';

export const fetchUser = async () =>{
    try{
        const response = await api.get('/api/v1/auth/user/fetch');

        // Check if the response indicates success
        if (response.data && response.data.success){
           
            return response.data;
        }else{
            throw new Error('Failed to fetch user data. Please try again.');
        }
    }catch (error){
        if (error.response && error.response.data){
            throw new Error(error.response.data.message || 'Failed to fetch user data. Please try again.');
        }else{
            throw new Error('Network error. Please check your connection and try again.');
        }
    }
};