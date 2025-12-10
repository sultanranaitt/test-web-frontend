import React from 'react';
import type { Employee } from '../../types/employee';
import { BarChart3, PieChart, TrendingUp, Users, Award, Clock, Target } from 'lucide-react';

interface AnalyticsPanelProps {
  employees: Employee[];
}

const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({ employees }) => {
  if (employees.length === 0) return null;

  // Calculate analytics
  const totalEmployees = employees.length;
  const avgAttendance = Math.round(employees.reduce((sum, emp) => sum + Number(emp.attendance), 0) / totalEmployees);
  const highPerformers = employees.filter(emp => Number(emp.attendance) >= 90).length;
  const lowPerformers = employees.filter(emp => Number(emp.attendance) < 75).length;

  // Class distribution
  const classDistribution = employees.reduce((acc, emp) => {
    acc[emp.class] = (acc[emp.class] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Age groups
  const ageGroups = {
    '15-20': employees.filter(emp => emp.age >= 15 && emp.age <= 20).length,
    '21-25': employees.filter(emp => emp.age >= 21 && emp.age <= 25).length,
    '26-30': employees.filter(emp => emp.age >= 26 && emp.age <= 30).length,
    '31+': employees.filter(emp => emp.age > 30).length,
  };

  return (
    <div className="space-y-6">
      {/* Analytics Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-linear-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
          <BarChart3 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-secondary-900">Analytics Dashboard</h3>
          <p className="text-secondary-600">Employee performance insights and trends</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-linear-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span className="text-xs font-medium text-blue-600 bg-blue-200 px-2 py-1 rounded-full">
              Total
            </span>
          </div>
          <p className="text-2xl font-bold text-blue-900">{totalEmployees}</p>
          <p className="text-sm text-blue-700">Employees</p>
        </div>

        <div className="bg-linear-to-br from-emerald-50 to-emerald-100 border border-emerald-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <span className="text-xs font-medium text-emerald-600 bg-emerald-200 px-2 py-1 rounded-full">
              Average
            </span>
          </div>
          <p className="text-2xl font-bold text-emerald-900">{avgAttendance}%</p>
          <p className="text-sm text-emerald-700">Attendance</p>
        </div>

        <div className="bg-linear-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <Award className="w-5 h-5 text-amber-600" />
            <span className="text-xs font-medium text-amber-600 bg-amber-200 px-2 py-1 rounded-full">
              High
            </span>
          </div>
          <p className="text-2xl font-bold text-amber-900">{highPerformers}</p>
          <p className="text-sm text-amber-700">Performers (≥90%)</p>
        </div>

        <div className="bg-linear-to-br from-red-50 to-red-100 border border-red-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <Target className="w-5 h-5 text-red-600" />
            <span className="text-xs font-medium text-red-600 bg-red-200 px-2 py-1 rounded-full">
              Low
            </span>
          </div>
          <p className="text-2xl font-bold text-red-900">{lowPerformers}</p>
          <p className="text-sm text-red-700">Performers (&lt;75%)</p>
        </div>
      </div>

      {/* Distribution Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class Distribution */}
        <div className="bg-white rounded-xl border border-secondary-200 p-6 shadow-sm">
          <div className="flex items-center space-x-2 mb-4">
            <PieChart className="w-5 h-5 text-primary-600" />
            <h4 className="text-lg font-semibold text-secondary-900">Class Distribution</h4>
          </div>
          <div className="space-y-3">
            {Object.entries(classDistribution).map(([className, count]) => {
              const percentage = Math.round((count / totalEmployees) * 100);
              return (
                <div key={className} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-secondary-700">{className}</span>
                    <span className="text-sm text-secondary-600">{count} ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-secondary-200 rounded-full h-2">
                    <div 
                      className="bg-linear-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Age Distribution */}
        <div className="bg-white rounded-xl border border-secondary-200 p-6 shadow-sm">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="w-5 h-5 text-primary-600" />
            <h4 className="text-lg font-semibold text-secondary-900">Age Distribution</h4>
          </div>
          <div className="space-y-3">
            {Object.entries(ageGroups).map(([ageGroup, count]) => {
              const percentage = Math.round((count / totalEmployees) * 100);
              return (
                <div key={ageGroup} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-secondary-700">{ageGroup} years</span>
                    <span className="text-sm text-secondary-600">{count} ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-secondary-200 rounded-full h-2">
                    <div 
                      className="bg-linear-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="bg-linear-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6">
        <h4 className="text-lg font-semibold text-secondary-900 mb-4">Performance Insights</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-500 rounded-lg">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm text-secondary-600">Performance Rate</p>
              <p className="font-semibold text-secondary-900">{Math.round((highPerformers / totalEmployees) * 100)}%</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-500 rounded-lg">
              <Users className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm text-secondary-600">Most Common Class</p>
              <p className="font-semibold text-secondary-900">
                {Object.entries(classDistribution).sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-500 rounded-lg">
              <Target className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm text-secondary-600">Needs Attention</p>
              <p className="font-semibold text-secondary-900">{lowPerformers} employees</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPanel;
