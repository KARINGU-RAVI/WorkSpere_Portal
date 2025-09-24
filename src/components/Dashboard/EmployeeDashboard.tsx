import React from 'react';
import { Calendar, Clock, Users, CheckCircle, AlertCircle } from 'lucide-react';
import DashboardCard from './DashboardCard';
import { useAuth } from '../../contexts/AuthContext';

const EmployeeDashboard: React.FC = () => {
  const { user } = useAuth();
  const currentTime = new Date().toLocaleTimeString();
  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const recentAttendance = [
    { date: '2025-01-20', clockIn: '09:15 AM', clockOut: '06:30 PM', status: 'Present' },
    { date: '2025-01-19', clockIn: '09:30 AM', clockOut: '06:45 PM', status: 'Late' },
    { date: '2025-01-18', clockIn: '09:00 AM', clockOut: '06:15 PM', status: 'Present' },
    { date: '2025-01-17', clockIn: '--', clockOut: '--', status: 'WFH' },
  ];

  const upcomingLeaves = [
    { type: 'Casual Leave', dates: 'Jan 25-26, 2025', status: 'Approved' },
    { type: 'Sick Leave', dates: 'Feb 10, 2025', status: 'Pending' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Good Morning! 👋</h1>
        <p className="text-gray-600 mt-1">{currentDate} • {currentTime}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Leave Balance"
          value="18 Days"
          icon={Calendar}
          color="blue"
        />
        <DashboardCard
          title="Hours This Month"
          value="168 hrs"
          icon={Clock}
          color="green"
          trend={{ value: 5.2, isPositive: true }}
        />
        <DashboardCard
          title="Pending Requests"
          value="2"
          icon={AlertCircle}
          color="yellow"
        />
        <DashboardCard
          title="Team Members"
          value="12"
          icon={Users}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Attendance</h3>
          <div className="space-y-3">
            {recentAttendance.map((record, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{record.date}</p>
                  <p className="text-sm text-gray-600">{record.clockIn} - {record.clockOut}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  record.status === 'Present' ? 'bg-green-100 text-green-800' :
                  record.status === 'Late' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {record.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Leaves</h3>
          <div className="space-y-3">
            {upcomingLeaves.map((leave, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{leave.type}</p>
                  <p className="text-sm text-gray-600">{leave.dates}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  leave.status === 'Approved' ? 'bg-green-100 text-green-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {leave.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">Quick Actions</h3>
            <p className="text-blue-100 mt-1">Manage your daily tasks</p>
          </div>
          <CheckCircle className="h-12 w-12 text-blue-200" />
        </div>
        <div className="flex flex-wrap gap-3 mt-4">
          <button 
            onClick={() => window.location.hash = '#attendance'}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg text-sm font-medium transition-all"
          >
            Clock In/Out
          </button>
          <button 
            onClick={() => window.location.hash = '#leaves'}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg text-sm font-medium transition-all"
          >
            Apply Leave
          </button>
          <button 
            onClick={() => alert('Payslip downloaded successfully!')}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg text-sm font-medium transition-all"
          >
            View Payslip
          </button>
          <button 
            onClick={() => window.location.hash = '#profile'}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg text-sm font-medium transition-all"
          >
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;