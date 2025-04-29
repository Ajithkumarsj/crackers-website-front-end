import React, { useState } from 'react';
import Sidebar from '../layouts/sidebar';
import Header from '../components/header';
import { SidebarProvider } from '../contexts/sidebar-context';

const MainLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };
    
    return (
        <SidebarProvider>
            <div className="flex h-screen bg-gray-100">
                {/* Sidebar */}
                <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
                
                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Header */}
                    <Header toggleSidebar={toggleSidebar} />
                    
                    {/* Page Content */}
                    <main className="flex-1 overflow-y-auto  bg-white">
                        {children}
                    </main>
                </div>
            </div>
        </SidebarProvider>
    );
};

export default MainLayout;
