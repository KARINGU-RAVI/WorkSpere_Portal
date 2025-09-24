import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import LoginForm from './components/Auth/LoginForm';
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard';
import UserProfile from './components/Profile/UserProfile';
import AttendanceTracker from './components/Attendance/AttendanceTracker';
import LeaveManagement from './components/Leaves/LeaveManagement';
import EmployeeManagement from './components/Employees/EmployeeManagement';
import PayrollManagement from './components/Payroll/PayrollManagement';
import ReportsAnalytics from './components/Reports/ReportsAnalytics';
import AnnouncementManagement from './components/Announcements/AnnouncementManagement';
import AIAssistant from './components/AI/AIAssistant';

const AppContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <EmployeeDashboard />;
      case 'profile':
        return <UserProfile />;
      case 'attendance':
        return <AttendanceTracker />;
      case 'leaves':
        return <LeaveManagement />;
      case 'employees':
        return <EmployeeManagement />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'payroll':
        return <PayrollManagement />;
      case 'announcements':
        return <AnnouncementManagement />;
      case 'chatbot':
        return <AIAssistant />;
      case 'settings':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
            <p className="text-gray-600 mt-1">Coming soon...</p>
          </div>
        );
      default:
        return <EmployeeDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
        />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50">
          {renderContent()}
        </main>
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;