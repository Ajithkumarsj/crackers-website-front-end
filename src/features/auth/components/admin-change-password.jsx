import React, { useContext, useState } from 'react';
import Swal from 'sweetalert2';
import { FaLock, FaSave, FaEye, FaEyeSlash } from 'react-icons/fa';
import { AuthContext } from '../contexts/auth-adminlogin-context'; 
import { useNavigate } from 'react-router-dom';

const AdminChangePassword = () => {
  const {
    user,
    handleChangeAdminPassword,
  } = useContext(AuthContext);

  const navigate = useNavigate();
  const adminId = user?.id;

  const [formData, setFormData] = useState({
    old_password: '',
    new_password: '',
    confirm_password: '',
  });

  const [passwordVisibility, setPasswordVisibility] = useState({
    old_password: false,
    new_password: false,
    confirm_password: false,
  });

  const [loading, setLoading] = useState(false);

  const togglePasswordVisibility = (field) => {
    setPasswordVisibility((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const renderPasswordField = (label, name) => (
    <div className="mb-4">
      <label className="block font-semibold mb-1">{label}</label>
      <div className="relative">
        <input
          type={passwordVisibility[name] ? 'text' : 'password'}
          name={name}
          value={formData[name]}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
          required
        />
        <span
          onClick={() => togglePasswordVisibility(name)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
        >
          {passwordVisibility[name] ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>
    </div>
  );

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!adminId) return;

  const { old_password, new_password, confirm_password } = formData;

  // === Client-side Validation ===
  if (!old_password || !new_password || !confirm_password) {
    Swal.fire({
      icon: 'warning',
      title: 'Missing Fields',
      text: 'All password fields are required.',
    });
    return;
  }

  if (new_password.length < 6) {
    Swal.fire({
      icon: 'warning',
      title: 'Weak Password',
      text: 'New password must be at least 6 characters long.',
    });
    return;
  }

  if (new_password !== confirm_password) {
    Swal.fire({
      icon: 'warning',
      title: 'Password Mismatch',
      text: 'New password and confirm password do not match.',
    });
    return;
  }

  setLoading(true);

  try {
    const response = await handleChangeAdminPassword(
      adminId,
      old_password,
      new_password,
      confirm_password
    );

    Swal.fire({
      icon: 'success',
      title: 'Password Updated',
      text: response.message || 'Password changed successfully',
    }).then(() => {
      navigate('/dashboard');
    });

    setFormData({
      old_password: '',
      new_password: '',
      confirm_password: '',
    });

  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Update Failed',
      text: error.message || 'Failed to update password',
    });
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6 flex items-center justify-center gap-2 text-blue-600">
        <FaLock /> Change Admin Password
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {renderPasswordField('Old Password', 'old_password')}
        {renderPasswordField('New Password', 'new_password')}
        {renderPasswordField('Confirm New Password', 'confirm_password')}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition flex items-center justify-center gap-2"
        >
          <FaSave />
          {loading ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </div>
  );
};

export default AdminChangePassword;
