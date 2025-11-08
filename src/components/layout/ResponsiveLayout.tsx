import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface ResponsiveLayoutProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
  header: React.ReactNode;
}

export default function ResponsiveLayout({ children, sidebar, header }: ResponsiveLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const toggleSidebar = () => {
    if (!isAnimating) {
      setSidebarOpen(!sidebarOpen);
    }
  };

  const closeSidebar = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setSidebarOpen(false);
      setTimeout(() => setIsAnimating(false), 300);
    }
  };

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [sidebarOpen]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header with Menu Button */}
      <div className="lg:hidden bg-white shadow-sm border-b border-gray-100">
        <div className="px-4 py-3 flex items-center justify-between">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#5F4A99] transition-all duration-200 active:scale-95"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8">
              <img
                src="/images/fcat-logo.png"
                alt="EZZY Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <div className="hidden h-8 w-8 bg-gradient-to-br from-[#5FAE45] to-[#4d8f37] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">EZZY</span>
              </div>
            </div>
            <div>
              <h1 className="text-sm font-bold text-gray-900">EZZY PORTAL</h1>
              <p className="text-xs text-gray-500">ABUJA</p>
            </div>
          </div>
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-[#5FAE45] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:block">
        {header}
      </div>

      <div className="flex">
        {/* Mobile Sidebar Overlay */}
        {(sidebarOpen || isAnimating) && (
          <div className="fixed inset-0 z-40 lg:hidden">
            {/* Backdrop */}
            <div 
              className={`fixed inset-0 bg-gray-600 transition-all duration-300 ease-in-out ${
                sidebarOpen ? 'bg-opacity-75' : 'bg-opacity-0'
              }`}
              onClick={closeSidebar}
            ></div>
            
            {/* Sidebar */}
            <div 
              className={`fixed inset-y-0 left-0 flex w-64 max-w-xs flex-1 flex-col bg-white shadow-xl transform transition-all duration-300 ease-in-out ${
                sidebarOpen ? 'translate-x-0' : '-translate-x-full'
              }`}
            >
              {/* Sidebar Header with Close Button */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
                <div className="flex items-center gap-2">
                  <div>
                    <h2 className="text-sm font-bold text-gray-900">Menu</h2>
                    <p className="text-xs text-gray-500">Navigation</p>
                  </div>
                </div>
                <button
                  onClick={closeSidebar}
                  className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#5FAE45] transition-all duration-200 active:scale-95"
                >
                  <X size={20} />
                </button>
              </div>
              
              {/* Sidebar Content */}
              <div className="flex-1 overflow-y-auto bg-white">
                {sidebar}
              </div>
            </div>
          </div>
        )}

        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          {sidebar}
        </div>

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="p-4 lg:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
