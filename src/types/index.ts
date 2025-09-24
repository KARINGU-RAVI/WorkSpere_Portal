export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'Employee' | 'Manager' | 'HR' | 'Admin';
  department: string;
  joiningDate: string;
  managerId?: string;
  location: string;
  profilePhoto?: string;
  isActive: boolean;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string;
  clockIn?: string;
  clockOut?: string;
  status: 'Present' | 'Absent' | 'Late' | 'WFH' | 'Half Day';
  totalHours?: number;
  overtimeHours?: number;
}

export interface LeaveRequest {
  id: string;
  userId: string;
  leaveType: 'Paid Leave' | 'Sick Leave' | 'Casual Leave' | 'Emergency Leave';
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedDate: string;
  approvedBy?: string;
  approvedDate?: string;
  comments?: string;
}

export interface LeaveBalance {
  userId: string;
  paidLeave: number;
  sickLeave: number;
  casualLeave: number;
  totalUsed: number;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  createdBy: string;
  createdAt: string;
  priority: 'Low' | 'Medium' | 'High';
  targetAudience: 'All' | 'Employees' | 'Managers' | 'HR';
}

export interface DashboardStats {
  totalEmployees: number;
  presentToday: number;
  onLeave: number;
  pendingLeaves: number;
  newJoinings: number;
}