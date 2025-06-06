import React, { useContext } from 'react';
import Swal from 'sweetalert2';
import { FaLock, FaSave, FaEye, FaEyeSlash } from 'react-icons/fa';
import { UserAuthContext } from '../../../features/auth/contexts/user-context';
import { useNavigate } from 'react-router-dom'; 

const ChangePassword = () => {
  const {
    user,
    changePasswordData,
    handleChangePasswordInput,
    handleChangePasswordSubmit,
    passwordVisibility,
    togglePasswordVisibility,
    loadingChangePassword,
  } = useContext(UserAuthContext);

  const navigate = useNavigate(); 
  const userId = user?.id;

  const renderPasswordField = (label, name) => (
    <div className="mb-4">
      <label className="block font-semibold mb-1">{label}</label>
      <div className="relative">
        <input
          type={passwordVisibility[name] ? 'text' : 'password'}
          name={name}
          value={changePasswordData[name]}
          onChange={handleChangePasswordInput}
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
  e.preventDefault(); // important to prevent page reload

  const result = await handleChangePasswordSubmit(); // no "e" passed in

  if (result.success) {
    Swal.fire({
      icon: 'success',
      title: 'Password Updated',
      text: result.message,
    }).then(() => {
      navigate('/');
    });
  } else {
    Swal.fire({
      icon: 'error',
      title: 'Update Failed',
      text: result.message,
    });
  }
};


  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6 flex items-center justify-center gap-2 text-blue-600">
        <FaLock /> Change Password
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {renderPasswordField('Old Password', 'old_password')}
        {renderPasswordField('New Password', 'new_password')}
        {renderPasswordField('Confirm New Password', 'confirm_password')}

        <button
          type="submit"
          disabled={loadingChangePassword}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition flex items-center justify-center gap-2"
        >
          <FaSave />
          {loadingChangePassword ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </div>
  );
};

export default ChangePassword;
