import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings,
  Users,
  BarChart3,
  Tag,
  ChevronDown,
  ChevronRight,
  X,
} from 'lucide-react';
import { useSidebar } from '../hooks/sidebar-hook';

const SideBar = ({ isOpen, toggleSidebar }) => {
  const { expandedMenus, toggleMenu, user } = useSidebar();

  const menuItems = [
    {
      title: 'Dashboard',
      icon: <LayoutDashboard size={20} className="text-sidebarIcon" />,
      path: '/dashboard',
      submenu: false,
    },
    {
      title: 'Products',
      icon: <Package size={20} className="text-sidebarIcon" />,
      submenu: true,
      submenuItems: [
        {
          title: 'Categories',
          path: '/categories',
          icon: <Tag size={20} className="text-sidebarIcon" />,
        },
        {
          title: 'All Products',
          path: '/products',
          icon: <Package size={20} className="text-sidebarIcon" />,
        },
      ],
    },
    {
      title: 'Orders',
      icon: <ShoppingCart size={20} className="text-sidebarIcon" />,
      submenu: true,
      submenuItems: [
        {
          title: 'All Orders',
          path: '/orders',
          icon: <ShoppingCart size={20} className="text-sidebarIcon" />,
        },
      ],
    },
    {
      title: 'Users',
      icon: <Users size={20} className="text-sidebarIcon" />,
      path: '/users',
      submenu: false,
    },
    {
      title: 'Reports',
      icon: <BarChart3 size={20} className="text-sidebarIcon" />,
      path: '/reports',
      submenu: false,
    },
    // Conditionally render the App-Setting menu item
    ...(user?.role !== 'admin'
      ? [
          {
            title: 'App-Setting',
            icon: <Settings size={20} className="text-sidebarIcon" />,
            path: '/appsettings',
            submenu: false,
          },
        ]
      : []),
  ];

  // Shared classes for active and hover states
  const activeClasses = 'bg-sidebarActiveBg text-sidebarTextActive';
  const inactiveClasses = 'text-sidebarText hover:bg-sidebarHoverBg hover:text-sidebarTextHover';

  return (
    <>
      {/* Mobile sidebar backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-sidebarBg shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-sidebarHoverBg">
          <div className="flex items-center">
            <span className="text-lg font-semibold text-sidebarText">
            {user?.role === 'admin' ? 'Crackers Admin' : 'Crackers SuperAdmin'}
            </span>
          </div>
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-md text-sidebarText hover:text-sidebarTextHover hover:bg-sidebarHoverBg lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Sidebar content */}
        <div className="py-6 overflow-y-auto">
          <nav className="px-2 space-y-4">
            {menuItems.map((item, index) => (
              <div key={index} className="mb-1">
                {item.submenu ? (
                  <div>
                    {/* Main menu button */}
                    <button
                      onClick={() => toggleMenu(item.title)}
                      className={`group w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md ${inactiveClasses}`}
                    >
                      <div className="flex items-center">
                        {/* Icon and title with group-hover */}
                        <span className="mr-3 text-sidebarIcon group-hover:text-sidebarTextHover">{item.icon}</span>
                        <span className="group-hover:text-sidebarTextHover">{item.title}</span>
                      </div>
                      {expandedMenus.includes(item.title) ? (
                        <ChevronDown className="text-sidebarIcon group-hover:text-sidebarTextHover" size={16} />
                      ) : (
                        <ChevronRight className="text-sidebarIcon group-hover:text-sidebarTextHover" size={16} />
                      )}
                    </button>

                    {/* Submenu items */}
                    {expandedMenus.includes(item.title) && (
                      <div className="mt-1 pl-10 space-y-1">
                        {item.submenuItems.map((subItem, subIndex) => (
                          <NavLink
                            key={subIndex}
                            to={subItem.path}
                            className={({ isActive }) =>
                              `group flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                                isActive ? activeClasses : inactiveClasses
                              }`
                            }
                            onClick={() => {
                              toggleSidebar();
                            }}
                          >
                            {/* Icon and title with group-hover */}
                            <span className="mr-3 text-sidebarIcon group-hover:text-sidebarTextHover">{subItem.icon}</span>
                            <span className="group-hover:text-sidebarTextHover">{subItem.title}</span>
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `group flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                        isActive ? activeClasses : inactiveClasses
                      }`
                    }
                    onClick={toggleSidebar}
                  >
                    {/* Icon and title with group-hover */}
                    <span className="mr-3 text-sidebarIcon group-hover:text-sidebarTextHover">{item.icon}</span>
                    <span className="group-hover:text-sidebarTextHover">{item.title}</span>
                  </NavLink>
                )}
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default SideBar;