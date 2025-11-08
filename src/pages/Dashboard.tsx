import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import ResponsiveLayout from "../components/layout/ResponsiveLayout";
import ResponsiveCard from "../components/ui/ResponsiveCard";
import ResponsiveGrid from "../components/ui/ResponsiveGrid";
import StatusCard from "../components/ui/StatusCard";
import NoticeCard from "../components/ui/NoticeCard";
import {
  Home,
  GraduationCap,
  Receipt,
  Building,
  BookOpen,
  Bell,
  CreditCard,
  FileText,
  User,
  HelpCircle,
  LogOut,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

function DesktopSidebar() {
  const [collapsed, setCollapsed] = React.useState(false);

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  return (
    <div className={`bg-white shadow-sm border-r border-gray-100 transition-all duration-300 ease-in-out ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      {/* Desktop Sidebar Header with Toggle Button */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div>
              <h2 className="text-sm font-bold text-gray-900">Menu</h2>
              <p className="text-xs text-gray-500">Navigation</p>
            </div>
          </div>
        )}
        <button
          onClick={toggleCollapse}
          className={`hidden lg:block p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#5FAE45] transition-all duration-200 active:scale-95 ${
            collapsed ? 'mx-auto' : ''
          }`}
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
      
      {/* Desktop Sidebar Content */}
      <div className="flex-1 overflow-y-auto">
        <Sidebar collapsed={collapsed} />
      </div>
    </div>
  );
}

function SidebarItem({ 
  icon, 
  label, 
  active = false, 
  collapsed = false 
}: { 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean; 
  collapsed?: boolean;
}) {
  return (
    <div
      className={[
        "flex items-center gap-3 py-3 cursor-pointer transition-all duration-200 relative group",
        collapsed ? "justify-center px-2" : "px-4 sm:px-6 lg:px-8",
        active ? "bg-green-50 text-[#5FAE45]" : "text-gray-700 hover:bg-gray-50 hover:text-[#5FAE45]",
      ].join(" ")}
    >
      <div className={`w-5 h-5 transition-all duration-200 ${active ? "text-[#5FAE45]" : "text-[#5FAE45] group-hover:scale-110"}`}>
        {icon}
      </div>
      {!collapsed && (
        <span className={`text-[10px] font-extrabold transition-all duration-200 ${active ? "underline" : "group-hover:translate-x-1"}`}>
          {label}
        </span>
      )}
      {active && !collapsed && (
        <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#5FAE45] rounded-l-full transition-all duration-200"></div>
      )}
    </div>
  );
}

function Sidebar({ collapsed = false }: { collapsed?: boolean }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="bg-white rounded-tl-lg h-full">
      <nav className={`pt-8 sm:pt-12 ${collapsed ? 'px-0' : 'px-0'}`}>
        <ul className="space-y-2">
          <li>
            <SidebarItem 
              icon={<Home className="w-5 h-5" />} 
              label="DASHBOARD" 
              active={true}
              collapsed={collapsed}
            />
          </li>
          <li>
            <SidebarItem 
              icon={<GraduationCap className="w-5 h-5" />} 
              label="COURSE REGISTRATION"
              collapsed={collapsed}
            />
          </li>
          <li>
            <SidebarItem 
              icon={<Receipt className="w-5 h-5" />} 
              label="SCHOOL FEES"
              collapsed={collapsed}
            />
          </li>
          <li>
            <SidebarItem 
              icon={<Building className="w-5 h-5" />} 
              label="ACCOMMODATION"
              collapsed={collapsed}
            />
          </li>
          <li>
            <SidebarItem 
              icon={<BookOpen className="w-5 h-5" />} 
              label="LIBRARY"
              collapsed={collapsed}
            />
          </li>
          <li>
            <SidebarItem 
              icon={<Bell className="w-5 h-5" />} 
              label="NOTICE BOARD"
              collapsed={collapsed}
            />
          </li>
          <li>
            <SidebarItem 
              icon={<CreditCard className="w-5 h-5" />} 
              label="CARDS"
              collapsed={collapsed}
            />
          </li>
          <li>
            <SidebarItem 
              icon={<FileText className="w-5 h-5" />} 
              label="RECORDS/DOCUMENTS"
              collapsed={collapsed}
            />
          </li>
          <li>
            <SidebarItem 
              icon={<User className="w-5 h-5" />} 
              label="PROFILE"
              collapsed={collapsed}
            />
          </li>
          <li>
            <SidebarItem 
              icon={<HelpCircle className="w-5 h-5" />} 
              label="HELP & SUPPORT"
              collapsed={collapsed}
            />
          </li>
        </ul>
        
        <div className="pt-8 flex justify-center">
          <button
            onClick={handleLogout}
            className={`w-4/5 flex items-center gap-3 px-4 sm:px-6 lg:px-8 py-3 text-white bg-[#5FAE45] hover:bg-[#4d8f37] transition-all duration-200 group rounded-lg font-medium ${
              collapsed ? 'justify-center px-2' : ''
            }`}
          >
            <LogOut className="w-5 h-5 transition-all duration-200 group-hover:scale-110" />
            {!collapsed && (
              <span className="text-xs font-extrabold transition-all duration-200 group-hover:translate-x-1">
                LOG OUT
              </span>
            )}
          </button>
        </div>
      </nav>
    </aside>
  );
}

function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100 px-6 py-4 sm:px-8 sm:py-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="h-12 w-12 sm:h-16 sm:w-16">
            <img
              src="/images/fcat-logo.png"
              alt="EZZY Logo"
              className="w-full h-full object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="hidden h-12 w-12 sm:h-16 sm:w-16 bg-gradient-to-br from-[#5FAE45] to-[#4d8f37] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm sm:text-lg">EZZY</span>
            </div>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg sm:text-xl font-bold text-gray-900">EZZY INTERNATIONAL OPEN UNIVERSITY</h1>
            <p className="text-sm text-gray-500">ABUJA NIGERIA.</p>
          </div>
          <div className="hidden sm:block ml-8">
            <input
              type="text"
              placeholder="Search Portal"
              className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5FAE45] focus:border-transparent w-[28rem]"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          {/* Action Icons */}
          <button className="w-10 h-10 bg-[#5FAE45] rounded-full flex items-center justify-center hover:bg-[#4d8f37] transition-colors">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </button>
          <button className="w-10 h-10 bg-[#5FAE45] rounded-full flex items-center justify-center hover:bg-[#4d8f37] transition-colors">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 8a6 6 0 0112 0v5l-2 2v1H8v-1l-2-2V8z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a3 3 0 006 0" />
            </svg>
          </button>
          
          {/* User Profile */}
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-900">SHERIF ADAMU</p>
            <p className="text-xs text-gray-500">U15VM1074</p>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center border-4 border-[#5FAE45]">
            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-[#5FAE45]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Dashboard() {

  const noticeData = [
    {
      title: "Faculty of Life Science",
      department: "Department of Life Science",
      content: "The Texas Education Agency recently released 2025 A–F Accountability Ratings for public schools",
      timeAgo: "2mins Ago"
    },
    {
      title: "Faculty of Engineering",
      department: "Department of Civil Engineering",
      content: "Important announcement regarding upcoming semester examinations and schedule changes",
      timeAgo: "15mins Ago"
    },
    {
      title: "Faculty of Arts",
      department: "Department of Literature",
      content: "New course registration guidelines and academic calendar updates for the current session",
      timeAgo: "1hr Ago"
    }
  ];

  return (
    <ResponsiveLayout
      header={<Header />}
      sidebar={<DesktopSidebar />}
    >
      {/* Basic Info Card */}
      <ResponsiveCard className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-0">BASIC INFO.</h2>
          <button className="text-[#5FAE45] text-sm font-medium hover:underline">View Profile</button>
        </div>
        <hr className="border-gray-200 mb-4 sm:mb-6" />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {/* Column 1 */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Name:</p>
              <p className="text-sm font-semibold text-gray-900">Sherif Adamu</p>
            </div>
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Reg No:</p>
              <div className="flex items-center gap-2">
                <span className="inline-block px-2 sm:px-3 py-1 bg-green-100 text-[#5FAE45] rounded-full text-xs font-bold">
                  U15VM1074
                </span>
                <button className="text-[#5FAE45] hover:text-[#4d8f37]">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z"/>
                    <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Faculty:</p>
              <p className="text-sm font-semibold text-gray-900">Animal Science</p>
            </div>
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Department:</p>
              <p className="text-sm font-semibold text-gray-900">Plant Science</p>
            </div>
          </div>

          {/* Column 3 */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Session:</p>
              <p className="text-sm font-semibold text-gray-900">2025/2026</p>
            </div>
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Level:</p>
              <p className="text-sm font-semibold text-[#5FAE45] cursor-pointer hover:underline">200 Level</p>
            </div>
          </div>

          {/* Column 4 */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Gender:</p>
              <p className="text-sm font-semibold text-gray-900">Male</p>
            </div>
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">State:</p>
              <p className="text-sm font-semibold text-gray-900">Kaduna</p>
            </div>
          </div>
        </div>
      </ResponsiveCard>

      {/* Stats Cards */}
      <div className="mb-4 sm:mb-6">
        <ResponsiveCard>
          <h3 className="text-lg font-bold text-gray-900 mb-4">BASIC STATS</h3>
          <hr className="border-gray-200 mb-4" />
          
          <ResponsiveGrid cols={{ mobile: 1, tablet: 2, desktop: 3 }} gap="md">
            <StatusCard
              title="SCHOOL FEES"
              status="success"
              statusText="Paid"
              icon={<CreditCard className="w-5 h-5 text-[#5FAE45]" />}
              actionButton={{
                text: "Pay Now",
                onClick: () => {},
                disabled: true
              }}
            />
            
            <StatusCard
              title="ACCOMODATION"
              status="error"
              statusText="Not Booked"
              icon={<Building className="w-5 h-5 text-[#5FAE45]" />}
              actionButton={{
                text: "Book Now",
                onClick: () => {}
              }}
            />
            
            <StatusCard
              title="COURSE REGISTERATION"
              status="error"
              statusText="Not Registered"
              icon={<BookOpenCheck className="w-5 h-5 text-[#5FAE45]" />}
              actionButton={{
                text: "Start",
                onClick: () => {}
              }}
            />
          </ResponsiveGrid>
        </ResponsiveCard>
      </div>

      {/* Notice Board */}
      <ResponsiveCard>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-0">Notice Board</h2>
          <button className="text-[#5FAE45] text-sm font-medium hover:underline">View All</button>
        </div>
        <hr className="border-gray-200 mb-4 sm:mb-6" />
        
        <ResponsiveGrid cols={{ mobile: 1, tablet: 2, desktop: 3 }} gap="md">
          {noticeData.map((notice, index) => (
            <NoticeCard
              key={index}
              title={notice.title}
              department={notice.department}
              content={notice.content}
              timeAgo={notice.timeAgo}
            />
          ))}
        </ResponsiveGrid>
      </ResponsiveCard>
    </ResponsiveLayout>
  );
}