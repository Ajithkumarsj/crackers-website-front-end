import React, { createContext, useState, useRef, useEffect } from 'react';
import { useAuth } from '../../features/auth/hooks/use-auth-adminlogin';

export const SidebarContext = createContext(undefined);

export const SidebarProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState([]);
  const { user, handleLogout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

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
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};