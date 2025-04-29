import React from 'react';
import { Menu, User, LogOut } from 'lucide-react';
import { useSidebar } from '../hooks/sidebar-hook';
import logo from '../../assets/logo.png';

const Header = ({ toggleSidebar }) => {
  const { user, handleLogout, dropdownOpen, dropdownRef, toggleDropdown } = useSidebar();

  return (
    <header className="bg-headerBg shadow-sm z-10">
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        {/* Left side - Logo and menu toggle */}
        <div className="flex items-center">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-md text-sidebarBg hover:text-headerTextSecondary hover:bg-sidebarBg lg:hidden"
            aria-label="Toggle sidebar"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center ml-4">
            <img src={logo} alt="Merit Crackers" className="h-8 w-auto mr-2" />
            <span className="text-lg font-semibold text-headerTextPrimary">Merit Crackers</span>
          </div>
        </div>

        {/* Right side - User profile and notifications */}
        <div className="flex items-center space-x-4">
          {/* User dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              className="flex items-center space-x-2 p-2 rounded-full text-headerIcon hover:bg-headerbg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
              onClick={toggleDropdown}
              aria-haspopup="true"
              aria-expanded={dropdownOpen}
              aria-label="User menu"
            >
              <div className="w-8 h-8 rounded-full bg-sidebarBg flex items-center justify-center text-headerIcon">
                <User size={18} />
              </div>
              <span className="hidden md:block font-medium text-headerTextPrimary">
                {user?.username || 'Admin'}
              </span>
            </button>

            {/* Dropdown menu */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-dropdownBg rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5">
                <div className="px-4 py-2 text-sm text-dropdownTextPrimary border-b border-gray-200">
                  <p className="font-medium">{user?.username || 'Admin'}</p>
                  <p className="text-dropdownTextSecondary text-xs">{user?.email || 'admin@example.com'}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full px-4 py-2 text-sm text-dropdownTextPrimary hover:bg-dropdownHoverBg"
                >
                  <LogOut size={16} className="mr-2" />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
