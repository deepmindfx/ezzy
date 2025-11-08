import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  CreditCard,
  Home,
  Library,
  Bell,
  FileText,
  UserCircle,
  HelpCircle,
  LogOut,
  X,
} from 'lucide-react';
import { clsx } from 'clsx';
import type { SidebarProps, NavigationItem } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'DASHBOARD',
    icon: LayoutDashboard,
    path: '/dashboard',
  },
  {
    id: 'course-registration',
    label: 'COURSE REGISTRATION',
    icon: BookOpen,
    path: '/course-registration',
  },
  {
    id: 'school-fees',
    label: 'SCHOOL FEES',
    icon: CreditCard,
    path: '/school-fees',
  },
  {
    id: 'accommodation',
    label: 'ACCOMMODATION',
    icon: Home,
    path: '/accommodation',
  },
  {
    id: 'library',
    label: 'LIBRARY',
    icon: Library,
    path: '/library',
  },
  {
    id: 'notice-board',
    label: 'NOTICE BOARD',
    icon: Bell,
    path: '/notice-board',
  },
  {
    id: 'cards',
    label: 'CARDS',
    icon: FileText,
    path: '/cards',
  },
  {
    id: 'records',
    label: 'RECORDS/DOCUMENTS',
    icon: FileText,
    path: '/records',
  },
  {
    id: 'profile',
    label: 'PROFILE',
    icon: UserCircle,
    path: '/profile',
  },
  {
    id: 'help',
    label: 'HELP & SUPPORT',
    icon: HelpCircle,
    path: '/help',
  },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, currentPath }) => {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={clsx(
          'fixed inset-y-0 left-0 z-50 w-80 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0',
          {
            'translate-x-0': isOpen,
            '-translate-x-full': !isOpen,
          }
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <button
              onClick={onClose}
              className="lg:hidden p-1 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#5FAE45]"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = currentPath === item.path;

              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={() => {
                    // Close mobile menu when navigating
                    if (window.innerWidth < 1024) {
                      onClose();
                    }
                  }}
                  className={({ isActive: linkIsActive }) =>
                    clsx(
                      'flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors group',
                      {
                        'bg-[#5FAE45] text-white': linkIsActive,
                        'text-gray-700 hover:bg-gray-100 hover:text-gray-900': !linkIsActive,
                      }
                    )
                  }
                >
                  <div className={clsx(
                    'w-8 h-8 rounded-lg flex items-center justify-center mr-3',
                    {
                      'bg-white bg-opacity-20': isActive,
                      'bg-gray-100 group-hover:bg-gray-200': !isActive,
                    }
                  )}>
                    <IconComponent className={clsx(
                      'h-5 w-5',
                      {
                        'text-white': isActive,
                        'text-gray-600': !isActive,
                      }
                    )} />
                  </div>
                  <span className="flex-1 text-xs font-semibold tracking-wide uppercase">
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="ml-2 bg-[#5FAE45] text-white text-xs font-medium px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 text-sm font-medium text-white rounded-lg bg-[#5FAE45] hover:bg-[#4d8f37] transition-colors focus:outline-none focus:ring-2 focus:ring-[#5FAE45]"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mr-3 bg-white bg-opacity-20">
                <LogOut className="h-5 w-5 text-white" />
              </div>
              <span className="flex-1 text-xs font-semibold tracking-wide uppercase">LOG OUT</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;