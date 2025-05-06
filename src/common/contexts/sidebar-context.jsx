import React, { createContext, useState, useRef, useEffect } from 'react';
import { useAuth } from '../../features/auth/hooks/use-auth-adminlogin';
  import { fetchCompanies } from '../../features/app-settings/services/app-settings-service';

export const SidebarContext = createContext(undefined);

export const SidebarProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState([]);
  const { user, handleLogout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  // // // Initialize with default values to prevent undefined errors
  const [title, setTitle] = useState('');
  const [logo, setLogo] = useState(null);

  const getAllHeaders = async () => {
    try {
      const data = await fetchCompanies(); // Should return an array or object
      const header = Array.isArray(data) ? data[0] : data;

      if (header && typeof header === 'object') {
        setTitle(header.title || '');
        setLogo(header.logo || null);
      }
    } catch (err) {
      console.error('Failed to fetch header data:', err);
    }
  };

  useEffect(() => {
    getAllHeaders();
  }, []);


  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  // Toggle dropdown
  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  const toggleMenu = (menuTitle, isSubNav = false) => {
    setExpandedMenus((prev) =>
      prev.includes(menuTitle)
        ? prev.filter((item) => item !== menuTitle)
        : [...prev, menuTitle]
    );
    // Automatically close the sidebar if a sub-navigation item is clicked in mobile view
    if (isSubNav && window.innerWidth <= 768) {
      closeSidebar();
    }
  };

  return (
    <SidebarContext.Provider
      value={{
        isOpen,
        toggleSidebar,
        closeSidebar,
        expandedMenus,
        toggleMenu,
        user,
        handleLogout,
        dropdownOpen,
        dropdownRef,
        toggleDropdown,
         logo,
         title,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};
