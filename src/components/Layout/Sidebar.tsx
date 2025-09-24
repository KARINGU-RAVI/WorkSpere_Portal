import React from 'react';
import { 
  Home, 
  Users, 
  Clock, 
  Calendar, 
  FileText, 
  Settings, 
  MessageSquare,
  BarChart3,
  UserCheck,
  DollarSign
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeTab, setActiveTab }) => {
  const { user } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, roles: ['Employee', 'Manager', 'HR', 'Admin'] },
    { id: 'profile', label: 'My Profile', icon: Users, roles: ['Employee', 'Manager', 'HR', 'Admin'] },
    { id: 'attendance', label: 'Attendance', icon: Clock, roles: ['Employee', 'Manager', 'HR', 'Admin'] },
    { id: 'leaves', label: 'Leave Management', icon: Calendar, roles: ['Employee', 'Manager', 'HR', 'Admin'] },
    { id: 'employees', label: 'Employee Management', icon: UserCheck, roles: ['Manager', 'HR', 'Admin'] },
    { id: 'reports', label: 'Reports', icon: BarChart3, roles: ['Manager', 'HR', 'Admin'] },
    { id: 'payroll', label: 'Payroll', icon: DollarSign, roles: ['HR', 'Admin'] },
    { id: 'announcements', label: 'Announcements', icon: FileText, roles: ['HR', 'Admin'] },
    { id: 'chatbot', label: 'AI Assistant', icon: MessageSquare, roles: ['Employee', 'Manager', 'HR', 'Admin'] },
    { id: 'settings', label: 'Settings', icon: Settings, roles: ['Admin'] },
  ];

  const filteredMenuItems = menuItems.filter(item => 
    user && item.roles.includes(user.role)
  );

  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
      `}
    >
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-blue-600">WorkSphere</h1>
          <p className="text-sm text-gray-500 mt-1">Employee Portal</p>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`
                  w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-colors duration-200
                  ${activeTab === item.id
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-sm text-blue-800 font-medium">Welcome back!</p>
            <p className="text-xs text-blue-600">{user?.name}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;