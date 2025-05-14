import React, { useEffect, useState, useContext } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import { useNavigate, useLocation } from 'react-router-dom';
import Marquee from '../../features/user-frontend/components/marquee';
import { fetchCompanies } from '../../features/app-settings/services/app-settings-service';
import { fetchCategories } from '../../features/product-category/services/category-service';
import { UserAuthContext } from '../../features/auth/contexts/user-context';

const Header = () => {
  const [company, setCompany] = useState({ title: '', logo: '' });
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, handleLogout } = useContext(UserAuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Fetch company info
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

  // Fetch categories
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

  // Sync selectedCategory with URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromUrl = params.get("category");
    setSelectedCategory(categoryFromUrl || "");
  }, [location.search]);

  // Handle dropdown change
  const handleCategoryChange = (e) => {
    const selectedName = e.target.value;
    setSelectedCategory(selectedName);
    navigate(selectedName ? `/product?category=${encodeURIComponent(selectedName)}` : '/product');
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
          <button className="flex items-center bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md text-sm md:text-base">
            <FaShoppingCart className="mr-2" />
            0
          </button>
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
            <a href="/" className="hover:text-title font-bold">Home</a>
            <a href="/product" className="hover:text-title font-bold">Product</a>
            <a href="#safety-tips" className="hover:text-title font-bold">Safety Tips</a>
            <a href="#contact" className="hover:text-title font-bold">Contact</a>

            {user ? (
              <>
                <span className="font-bold text-red-700">Hello, {user.username}</span>
                <button
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-800 font-bold"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <a href="/login" className="hover:text-title font-bold">Login</a>
                <a href="/login" className="hover:text-title font-bold">Register</a>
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
              <a href="/" className="text-black hover:text-title">Home</a>
              <a href="/product" className="text-black hover:text-title">Product</a>
              <a href="#safety-tips" className="text-black hover:text-title">Safety Tips</a>
              <a href="#contact" className="text-black hover:text-title">Contact</a>
              {user ? (
                <>
                  <span className="text-gray-700 font-semibold">Hello, {user.username}</span>
                  <button
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-red-800 font-bold text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <a href="/login" className="text-black hover:text-title">Login</a>
                  <a href="/login" className="text-black hover:text-title">Register</a>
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
