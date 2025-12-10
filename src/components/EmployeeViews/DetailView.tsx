import React from 'react';
import type { Employee } from '../../types/employee';
import { Users, Calendar, Award, Edit, Flag, Trash2, Star, TrendingUp, Clock, Target, Briefcase, GraduationCap } from 'lucide-react';

interface DetailViewProps {
  employee: Employee | null;
  onClose: () => void;
  onEdit?: (employee: Employee) => void;
  onDelete?: (employee: Employee) => void;
  onFlag?: (employee: Employee) => void;
}

const DetailView: React.FC<DetailViewProps> = ({ 
  employee, 
  onClose, 
  onEdit, 
  onDelete, 
  onFlag 
}) => {
  if (!employee) return null;

  const getPerformanceColor = (attendance: string) => {
    const attendanceNum = parseInt(attendance.replace('%', '')) || 0;
    if (attendanceNum >= 90) return 'from-emerald-500 to-green-600';
    if (attendanceNum >= 75) return 'from-amber-500 to-orange-600';
    return 'from-rose-500 to-red-600';
  };

  const getPerformanceLevel = (attendance: string) => {
    const attendanceNum = parseInt(attendance.replace('%', '')) || 0;
    if (attendanceNum >= 90) return 'Excellent';
    if (attendanceNum >= 75) return 'Good';
    return 'Needs Improvement';
  };

  const getAvatarUrl = (employeeId: string) => {
    return `https://picsum.photos/seed/employee-${employeeId}/200/200.jpg`;
  };

  const handleAction = (action: string) => {
    switch (action) {
      case 'edit':
        onEdit?.(employee);
        break;
      case 'delete':
        if (window.confirm(`Are you sure you want to delete ${employee.name}? This action cannot be undone.`)) {
          onDelete?.(employee);
          onClose();
        }
        break;
      case 'flag':
        onFlag?.(employee);
        break;
    }
  };

  const attendanceNum = parseInt(employee.attendance.replace('%', '')) || 0;

  return (
    <div className="relative max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="relative bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600 rounded-3xl p-8 sm:p-12 mb-8 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-400/20 rounded-full blur-2xl animate-bounce"></div>
        </div>

        {/* Content */}
        <div className="relative flex flex-col sm:flex-row items-center sm:items-end space-y-6 sm:space-y-0 sm:space-x-8">
          {/* Avatar */}
          <div className="relative group">
            <div className="absolute inset-0 bg-linear-to-r from-purple-400 to-cyan-400 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            <img
              src={getAvatarUrl(employee.id)}
              alt={employee.name}
              className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-2xl border-4 border-white/20 shadow-2xl object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Employee Info */}
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">{employee.name}</h1>
            <p className="text-white/80 text-lg mb-4">{employee.subject} Specialist</p>
            
            <div className="flex flex-wrap justify-center sm:justify-start gap-3">
              <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
                <p className="text-white/70 text-sm">Class</p>
                <p className="text-white font-semibold">{employee.class}</p>
              </div>
              <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
                <p className="text-white/70 text-sm">Age</p>
                <p className="text-white font-semibold">{employee.age} years</p>
              </div>
              <div className={`px-4 py-2 bg-linear-to-r ${getPerformanceColor(employee.attendance)} rounded-lg`}>
                <p className="text-white/90 text-sm">Performance</p>
                <p className="text-white font-semibold">{getPerformanceLevel(employee.attendance)}</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex space-x-3">
            <button
              onClick={() => handleAction('edit')}
              className="p-3 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 transition-all duration-200 border border-white/20 group"
              title="Edit Employee"
            >
              <Edit className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-200" />
            </button>
            <button
              onClick={() => handleAction('flag')}
              className="p-3 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 transition-all duration-200 border border-white/20 group"
              title="Flag Employee"
            >
              <Flag className="w-5 h-5 text-white group-hover:animate-pulse" />
            </button>
            <button
              onClick={() => handleAction('delete')}
              className="p-3 bg-red-500/20 backdrop-blur-md rounded-xl hover:bg-red-500/30 transition-all duration-200 border border-red-500/30 group"
              title="Delete Employee"
            >
              <Trash2 className="w-5 h-5 text-red-400 group-hover:scale-110 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Performance Overview */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5" />
              <span>Performance Overview</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-linear-to-br from-purple-500/20 to-purple-600/20 rounded-xl p-4 border border-purple-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/70">Attendance Rate</span>
                  <Target className="w-4 h-4 text-purple-400" />
                </div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-white">{employee.attendance}</span>
                  <span className="text-white/70 text-sm">Rate</span>
                </div>
                <div className="mt-3 w-full bg-white/10 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full bg-linear-to-r ${getPerformanceColor(employee.attendance)}`}
                    style={{ width: `${attendanceNum}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-linear-to-br from-blue-500/20 to-blue-600/20 rounded-xl p-4 border border-blue-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/70">Experience Level</span>
                  <Award className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-white">{employee.age}</span>
                  <span className="text-white/70 text-sm">Years</span>
                </div>
                <div className="mt-2">
                  <span className="text-blue-400 text-sm font-medium">Mid-Level Professional</span>
                </div>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Personal Information</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Full Name</p>
                    <p className="text-white font-medium">{employee.name}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Age</p>
                    <p className="text-white font-medium">{employee.age} years old</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Subject</p>
                    <p className="text-white font-medium">{employee.subject}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Class</p>
                    <p className="text-white font-medium">{employee.class}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Attendance</p>
                    <p className="text-white font-medium">{employee.attendance}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-rose-500/20 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-rose-400" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Member Since</p>
                    <p className="text-white font-medium">{new Date(employee.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Stats & Actions */}
        <div className="space-y-8">
          {/* Quick Stats */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <Star className="w-5 h-5" />
              <span>Quick Stats</span>
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/70">Performance Level</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium bg-linear-to-r ${getPerformanceColor(employee.attendance)} text-white`}>
                  {getPerformanceLevel(employee.attendance)}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/70">Attendance Score</span>
                <span className="text-white font-bold">{employee.attendance}</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/70">Experience</span>
                <span className="text-white font-bold">{employee.age} years</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/70">Status</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">Active</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <Target className="w-5 h-5" />
              <span>Actions</span>
            </h2>
            
            <div className="space-y-3">
              <button
                onClick={() => handleAction('edit')}
                className="w-full flex items-center justify-center space-x-3 px-4 py-3 bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl transition-all duration-300 font-medium shadow-lg hover:shadow-xl hover:scale-[1.02]"
              >
                <Edit className="w-5 h-5" />
                <span>Edit Employee</span>
              </button>
              
              <button
                onClick={() => handleAction('flag')}
                className="w-full flex items-center justify-center space-x-3 px-4 py-3 bg-linear-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-xl transition-all duration-300 font-medium shadow-lg hover:shadow-xl hover:scale-[1.02]"
              >
                <Flag className="w-5 h-5" />
                <span>Flag Employee</span>
              </button>
              
              <button
                onClick={() => handleAction('delete')}
                className="w-full flex items-center justify-center space-x-3 px-4 py-3 bg-linear-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white rounded-xl transition-all duration-300 font-medium shadow-lg hover:shadow-xl hover:scale-[1.02]"
              >
                <Trash2 className="w-5 h-5" />
                <span>Delete Employee</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailView;
