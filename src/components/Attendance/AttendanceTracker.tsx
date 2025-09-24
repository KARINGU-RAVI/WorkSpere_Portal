import React, { useState } from 'react';
import { Clock, MapPin, Calendar, TrendingUp } from 'lucide-react';

const AttendanceTracker: React.FC = () => {
  const [isClockingIn, setIsClockingIn] = useState(false);
  const [isClockingOut, setIsClockingOut] = useState(false);
  const [clockedIn, setClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<string | null>(null);

  const handleClockIn = async () => {
    setIsClockingIn(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const now = new Date().toLocaleTimeString();
    setClockInTime(now);
    setClockedIn(true);
    setIsClockingIn(false);
  };

  const handleClockOut = async () => {
    setIsClockingOut(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setClockedIn(false);
    setClockInTime(null);
    setIsClockingOut(false);
  };

  const attendanceHistory = [
    { date: '2025-01-20', clockIn: '09:15 AM', clockOut: '06:30 PM', hours: '9h 15m', status: 'Present' },
    { date: '2025-01-19', clockIn: '09:30 AM', clockOut: '06:45 PM', hours: '9h 15m', status: 'Late' },
    { date: '2025-01-18', clockIn: '09:00 AM', clockOut: '06:15 PM', hours: '9h 15m', status: 'Present' },
    { date: '2025-01-17', clockIn: '--', clockOut: '--', hours: '8h 00m', status: 'WFH' },
    { date: '2025-01-16', clockIn: '09:10 AM', clockOut: '06:20 PM', hours: '9h 10m', status: 'Present' },
  ];

  const currentTime = new Date().toLocaleTimeString();
  const currentDate = new Date().toLocaleDateString();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Attendance Tracker</h1>
        <p className="text-gray-600 mt-1">Track your daily attendance and work hours</p>
      </div>

      {/* Clock In/Out Card */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-8 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl font-bold">{currentTime}</h2>
            <p className="text-blue-100">{currentDate}</p>
            <div className="flex items-center mt-2 text-blue-100">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="text-sm">Hyderabad Office</span>
            </div>
          </div>

          <div className="flex flex-col items-center space-y-4">
            {!clockedIn ? (
              <button
                onClick={handleClockIn}
                disabled={isClockingIn}
                className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors disabled:opacity-50 flex items-center space-x-2"
              >
                <Clock className="h-5 w-5" />
                <span>{isClockingIn ? 'Clocking In...' : 'Clock In'}</span>
              </button>
            ) : (
              <div className="text-center">
                <p className="text-blue-100 mb-2">Clocked in at: {clockInTime}</p>
                <button
                  onClick={handleClockOut}
                  disabled={isClockingOut}
                  className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors disabled:opacity-50 flex items-center space-x-2"
                >
                  <Clock className="h-5 w-5" />
                  <span>{isClockingOut ? 'Clocking Out...' : 'Clock Out'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Today's Hours</p>
              <p className="text-2xl font-bold text-gray-900">8h 45m</p>
            </div>
            <Clock className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Week</p>
              <p className="text-2xl font-bold text-gray-900">42h 15m</p>
            </div>
            <Calendar className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">168h 30m</p>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overtime</p>
              <p className="text-2xl font-bold text-gray-900">12h 30m</p>
            </div>
            <Clock className="h-8 w-8 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Attendance History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Recent Attendance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Clock In</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Clock Out</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Hours</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {attendanceHistory.map((record, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {record.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.clockIn}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.clockOut}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.hours}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      record.status === 'Present' ? 'bg-green-100 text-green-800' :
                      record.status === 'Late' ? 'bg-yellow-100 text-yellow-800' :
                      record.status === 'WFH' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AttendanceTracker;