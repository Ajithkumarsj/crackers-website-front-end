import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../features/auth/contexts/auth-adminlogin-context';
import { updateAdminProfile } from '../../../features/user-admin/services/fetch-user';
import Swal from 'sweetalert2';

const AdminUpdateForm = () => {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    contact: '',
    address: '',
    pincode: '',
  });

  useEffect(() => {
    console.log('user from context:', user);
    const savedUser = JSON.parse(localStorage.getItem('currentUser'));
    console.log('savedUser from localStorage:', savedUser);

    if (user) {
      setFormData({
        username: user.username ?? '',
        email: user.email ?? '',
        contact: user.contact ?? '',
        address: user.address ?? '',
        pincode: user.pincode ?? '',
      });
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else if (savedUser) {
      setFormData({
        username: savedUser.username ?? '',
        email: savedUser.email ?? '',
        contact: savedUser.contact ?? '',
        address: savedUser.address ?? '',
        pincode: savedUser.pincode ?? '',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!user?.id) {
      Swal.fire({
        icon: 'error',
        title: 'User ID missing',
        text: 'Cannot update profile without user ID.',
      });
      return;
    }

    const updatedData = { ...formData, user_id: user.id };

    try {
      const result = await updateAdminProfile(updatedData);
      if (result.success) {
        localStorage.setItem('currentUser', JSON.stringify(result.user));
        setUser(result.user);

        Swal.fire({
          icon: 'success',
          title: 'Profile Updated',
          text: 'Redirecting to home...',
          timer: 1200,
          showConfirmButton: false,
        });

        setTimeout(() => navigate('/dashboard'), 1300);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Update Failed',
          text: result.message || 'Failed to update profile.',
        });
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.message || 'An unexpected error occurred.',
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-white shadow-md rounded-lg border border-gray-200">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6 border-b pb-2">Admin Profile</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {[
          { label: 'Full Name', name: 'username', type: 'text' },
          { label: 'Email Address', name: 'email', type: 'email' },
          { label: 'Contact Number', name: 'contact', type: 'text' },
          { label: 'Address', name: 'address', type: 'text' },
          { label: 'Pincode', name: 'pincode', type: 'text' },
        ].map(({ label, name, type }) => (
          <div key={name} className="flex flex-col">
            <label className="text-sm text-gray-700 font-medium mb-1">{label}</label>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              className="border border-gray-300 rounded px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50"
              placeholder={`Enter ${label}`}
            />
          </div>
        ))}
      </div>

      <div className="mt-8 text-right">
        <button
          onClick={handleSave}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded shadow transition duration-200"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default AdminUpdateForm;
