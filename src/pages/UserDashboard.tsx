import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Shield } from 'lucide-react';

const UserDashboard: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600 opacity-90"></div>
      
      <div className="relative w-full max-w-2xl">
        {/* Glass Card Container */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl p-8">
          
          {/* Header with Logout */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
              <p className="text-white/80">Your personal dashboard</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-all duration-200 backdrop-blur-sm border border-white/30"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          {/* User Profile Card */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-6">
              {/* Avatar */}
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
                <User className="w-10 h-10 text-white" />
              </div>
              
              {/* User Info */}
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-white mb-3">{user?.name}</h2>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-white/60" />
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/20 text-white border border-white/30">
                    {user?.role || 'user'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <User className="w-6 h-6 text-white" />
              </div>
              <p className="text-white/60 text-sm mb-1">Account Type</p>
              <p className="text-white font-semibold">Standard User</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <p className="text-white/60 text-sm mb-1">Status</p>
              <p className="text-white font-semibold">Active</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <p className="text-white/60 text-sm mb-1">Notifications</p>
              <p className="text-white font-semibold">Enabled</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 rounded-xl p-4 text-left transition-all duration-200 group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">View Profile</p>
                  <p className="text-white/60 text-sm">Manage your personal information</p>
                </div>
              </div>
            </button>
            
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 rounded-xl p-4 text-left transition-all duration-200 group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">Security Settings</p>
                  <p className="text-white/60 text-sm">Password and security preferences</p>
                </div>
              </div>
            </button>
          </div>

          {/* Footer Message */}
          <div className="mt-8 text-center">
            <p className="text-white/60 text-sm">
              Need help? Contact your administrator for additional access or support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
