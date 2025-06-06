import React, { useEffect, useState, useContext, useRef } from 'react';
import {
  FaShoppingCart,
  FaUserCircle,
  FaSignOutAlt,
  FaUserEdit,
  FaKey, 
} from 'react-icons/fa';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Marquee from '../../features/user-frontend/components/marquee';
import { fetchCompanies } from '../../features/app-settings/services/app-settings-service';
import { fetchCategories } from '../../features/product-category/services/category-service';
import { UserAuthContext } from '../../features/auth/contexts/user-context';
import { useCart } from '../../features/user-frontend/contexts/card-context';
import Swal from 'sweetalert2';

const Header = () => {
  const [company, setCompany] = useState({ title: '', logo: '' });
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const { user, handleLogout } = useContext(UserAuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const { getCartCount } = useCart();

  useEffect(() => {
    const getCompanyData = async () => {
      try {
        const data = await fetchCompanies();
        if (data?.length) {
          setCompany({ title: data[0].title, logo: data[0].logo });
        }
      } catch (error) {
        console.error('Failed to fetch company info:', error);
      }
    };
    getCompanyData();
  }, []);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(Array.isArray(data) ? data : data?.categories || []);
      } catch (error) {
        console.error('Failed to load categories:', error);
      }
    };
    loadCategories();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromUrl = params.get('category');
    setSelectedCategory(categoryFromUrl || '');
  }, [location.search]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleCategoryChange = (e) => {
    const selectedName = e.target.value;
    setSelectedCategory(selectedName);
    navigate(
      selectedName ? `/product?category=${encodeURIComponent(selectedName)}` : '/product'
    );
  };

  return (
    <div className="px-4">
      <header className="flex items-center justify-between p-4 bg-white text-black flex-wrap">
        <div className="flex items-center flex-grow md:flex-grow-0">
          {company.logo && (
            <img src={company.logo} alt="Logo" className="h-12 mr-4 md:mr-9" />
          )}
          <span className="text-2xl md:text-3xl font-bold">
            <span className="text-title">{company.title?.split(' ')[0]}</span>{' '}
            <span className="text-black">{company.title?.split(' ')[1]}</span>
          </span>
        </div>

        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 text-sm md:text-base">
            Download Price List
          </button>

          {/* Cart Button */}
          <button
            onClick={() => {
              if (!user) {
                Swal.fire({
                  icon: 'warning',
                  title: 'Login Required',
                  text: 'Please log in to view your cart.',
                  confirmButtonText: 'Go to Login',
                  confirmButtonColor: '#3085d6',
                }).then((result) => {
                  if (result.isConfirmed) {
                    navigate('/login');
                  }
                });
              } else {
                navigate('/cart');
              }
            }}
            className="relative bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md"
          >
            <FaShoppingCart />
            <span className="absolute -top-1 -right-2 text-xs bg-red-500 rounded-full w-5 h-5 flex items-center justify-center">
              {getCartCount()}
            </span>
          </button>

          {/* User Dropdown */}
          {user && (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2 p-2 rounded-full text-headerTextPrimary hover:bg-headerbg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
              >
                <FaUserCircle className="text-2xl" />
                <span className="hidden md:inline font-semibold">{user.username}</span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white shadow-lg rounded-md z-50">
                  <div className="px-4 py-2 border-b border-gray-200">
                    <p className="font-semibold">{user.username}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>

                  {/* Edit Profile */}
                  <button
                    onClick={() => {
                      navigate('/profile');
                      setDropdownOpen(false);
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <FaUserEdit className="mr-2" />
                    Edit Profile
                  </button>

                  {/* Change Password */}
                                    <button
                      onClick={() => {
                        navigate(`/userchange-password/${user?.id}`);
                        setDropdownOpen(false);
                      }}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <FaKey className="mr-2" />
                      Change Password
                    </button>


                  {/* Sign Out */}
                  <button
                    onClick={() => {
                      handleLogout();
                      navigate('/');
                      setDropdownOpen(false);
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <FaSignOutAlt className="mr-2" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      <div className="w-full bg-white">
        <Marquee text="Welcome to Merit Crackers! Viruthunagar." />
      </div>

      <nav className="bg-blue-30 text-black px-6 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Category Dropdown */}
          <div className="flex items-center space-x-4">
            {categories.length > 0 && (
              <select
                value={selectedCategory}
                onChange={handleCategoryChange}
                className="p-2 rounded bg-title text-white font-bold"
              >
                <option value="">Sort by Collection</option>
                {categories.map((category) => (
                  <option
                    key={category.id}
                    value={category.name}
                    className="font-normal bg-white text-black"
                  >
                    {category.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-title font-bold">Home</Link>
            <Link to="/product" className="hover:text-title font-bold">Product</Link>
            <Link to="#safety-tips" className="hover:text-title font-bold">Safety Tips</Link>
            <Link to="#contact" className="hover:text-title font-bold">Contact</Link>
            {!user && (
              <>
                <Link to="/login" className="hover:text-title font-bold">Login</Link>
                <Link to="/register" className="hover:text-title font-bold">Register</Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-black focus:outline-none">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-white shadow-md rounded p-4">
            <div className="flex flex-col space-y-4">
              <Link to="/" className="text-black hover:text-title">Home</Link>
              <Link to="/product" className="text-black hover:text-title">Product</Link>
              <Link to="#safety-tips" className="text-black hover:text-title">Safety Tips</Link>
              <Link to="#contact" className="text-black hover:text-title">Contact</Link>
              {user ? (
                <>
                  <Link to="/profile" className="text-black hover:text-title">Edit Profile</Link>
                  <Link to="/change-password" className="text-black hover:text-title">Change Password</Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      navigate('/');
                    }}
                    className="text-red-600 hover:text-red-800 font-bold"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-black hover:text-title">Login</Link>
                  <Link to="/register" className="text-black hover:text-title">Register</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Header;
