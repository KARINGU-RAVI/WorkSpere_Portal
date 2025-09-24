import React, { useState } from 'react';
import { Megaphone, Plus, Edit, Trash2, Eye, Calendar, Users, AlertCircle } from 'lucide-react';
import { Announcement } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

const AnnouncementManagement: React.FC = () => {
  const { user } = useAuth();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: '1',
      title: 'Holiday Notice - Gandhi Jayanti',
      message: 'Office will remain closed on 2nd October for Gandhi Jayanti. Regular operations will resume on 3rd October.',
      createdBy: 'Sneha Verma',
      createdAt: '2025-01-15T10:00:00Z',
      priority: 'High',
      targetAudience: 'All'
    },
    {
      id: '2',
      title: 'New Work From Home Policy',
      message: 'We are implementing a new hybrid work policy effective from 1st October. Employees can work from home up to 3 days per week with manager approval.',
      createdBy: 'Admin User',
      createdAt: '2025-01-20T14:30:00Z',
      priority: 'Medium',
      targetAudience: 'All'
    },
    {
      id: '3',
      title: 'Engineering Team Outing',
      message: 'Engineering team outing is scheduled for 10th October at Wonderla. Please confirm your participation by 5th October.',
      createdBy: 'Priya Sharma',
      createdAt: '2025-01-21T09:15:00Z',
      priority: 'Low',
      targetAudience: 'Employees'
    },
    {
      id: '4',
      title: 'Q4 Performance Reviews',
      message: 'Q4 performance review cycle will begin from 15th October. Please complete your self-assessments by 20th October.',
      createdBy: 'Sneha Verma',
      createdAt: '2025-01-18T16:45:00Z',
      priority: 'High',
      targetAudience: 'All'
    }
  ]);

  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    message: '',
    priority: 'Medium' as Announcement['priority'],
    targetAudience: 'All' as Announcement['targetAudience']
  });

  const handleCreateAnnouncement = () => {
    const announcement: Announcement = {
      id: Date.now().toString(),
      ...newAnnouncement,
      createdBy: user?.name || 'Unknown',
      createdAt: new Date().toISOString()
    };
    setAnnouncements([announcement, ...announcements]);
    setNewAnnouncement({
      title: '',
      message: '',
      priority: 'Medium',
      targetAudience: 'All'
    });
    setShowCreateModal(false);
  };

  const handleDeleteAnnouncement = (id: string) => {
    if (confirm('Are you sure you want to delete this announcement?')) {
      setAnnouncements(announcements.filter(ann => ann.id !== id));
    }
  };

  const handleViewDetails = (announcement: Announcement) => {
    setSelectedAnnouncement(announcement);
    setShowDetailsModal(true);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'High': return <AlertCircle className="h-4 w-4" />;
      case 'Medium': return <Calendar className="h-4 w-4" />;
      case 'Low': return <Users className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Announcements</h1>
          <p className="text-gray-600 mt-1">Manage company-wide communications</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Create Announcement</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Announcements</p>
              <p className="text-2xl font-bold text-gray-900">{announcements.length}</p>
            </div>
            <Megaphone className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">High Priority</p>
              <p className="text-2xl font-bold text-red-600">
                {announcements.filter(a => a.priority === 'High').length}
              </p>
            </div>
            <AlertCircle className="h-8 w-8 text-red-500" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Week</p>
              <p className="text-2xl font-bold text-green-600">
                {announcements.filter(a => {
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return new Date(a.createdAt) > weekAgo;
                }).length}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-green-500" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Company Wide</p>
              <p className="text-2xl font-bold text-purple-600">
                {announcements.filter(a => a.targetAudience === 'All').length}
              </p>
            </div>
            <Users className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div key={announcement.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{announcement.title}</h3>
                  <span className={`inline-flex items-center space-x-1 px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(announcement.priority)}`}>
                    {getPriorityIcon(announcement.priority)}
                    <span>{announcement.priority}</span>
                  </span>
                  <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                    {announcement.targetAudience}
                  </span>
                </div>
                <p className="text-gray-600 mb-3 line-clamp-2">{announcement.message}</p>
                <div className="flex items-center text-sm text-gray-500 space-x-4">
                  <span>By {announcement.createdBy}</span>
                  <span>•</span>
                  <span>{formatDate(announcement.createdAt)}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => handleViewDetails(announcement)}
                  className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDeleteAnnouncement(announcement.id)}
                  className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Announcement Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Announcement</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={newAnnouncement.title}
                  onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter announcement title..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  value={newAnnouncement.message}
                  onChange={(e) => setNewAnnouncement({ ...newAnnouncement, message: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter announcement message..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <select
                    value={newAnnouncement.priority}
                    onChange={(e) => setNewAnnouncement({ ...newAnnouncement, priority: e.target.value as Announcement['priority'] })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
                  <select
                    value={newAnnouncement.targetAudience}
                    onChange={(e) => setNewAnnouncement({ ...newAnnouncement, targetAudience: e.target.value as Announcement['targetAudience'] })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="All">All Employees</option>
                    <option value="Employees">Employees Only</option>
                    <option value="Managers">Managers Only</option>
                    <option value="HR">HR Only</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex space-x-3 pt-6">
              <button
                onClick={handleCreateAnnouncement}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
              >
                Create Announcement
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 px-4 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Announcement Details Modal */}
      {showDetailsModal && selectedAnnouncement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Announcement Details</h3>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <h4 className="text-xl font-bold text-gray-900">{selectedAnnouncement.title}</h4>
                  <span className={`inline-flex items-center space-x-1 px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(selectedAnnouncement.priority)}`}>
                    {getPriorityIcon(selectedAnnouncement.priority)}
                    <span>{selectedAnnouncement.priority}</span>
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed">{selectedAnnouncement.message}</p>
              </div>
              <div className="border-t pt-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="font-medium text-gray-500">Created By</label>
                    <p className="text-gray-900">{selectedAnnouncement.createdBy}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-500">Created At</label>
                    <p className="text-gray-900">{formatDate(selectedAnnouncement.createdAt)}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-500">Target Audience</label>
                    <p className="text-gray-900">{selectedAnnouncement.targetAudience}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-500">Priority</label>
                    <p className="text-gray-900">{selectedAnnouncement.priority}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnnouncementManagement;