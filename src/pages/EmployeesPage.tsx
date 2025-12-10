import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import GridView from '../components/EmployeeViews/GridView';
import TileView from '../components/EmployeeViews/TileView';
import DetailView from '../components/EmployeeViews/DetailView';
import EditModal from '../components/EmployeeViews/EditModal';
import FlagModal from '../components/EmployeeViews/FlagModal';
import ConfirmModal from '../components/EmployeeViews/ConfirmModal';
import Toast from '../components/UI/Toast';
import AnalyticsPanel from '../components/EmployeeViews/AnalyticsPanel';
import type { Employee } from '../types/employee';
import { employeeService } from '../services/api';
import { Grid, Layout, ArrowLeft, Users, TrendingUp, Award, Clock, Download, RefreshCw, Plus, BarChart3 } from 'lucide-react';

const EmployeesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showDetailView, setShowDetailView] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showFlagModal, setShowFlagModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState<'success' | 'error' | 'warning' | 'info'>('success');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);

  const viewMode = searchParams.get('view') || 'tiles';

  const handleEmployeeSelect = (employee: Employee) => {
    setSelectedEmployee(employee);
    setShowDetailView(true);
  };

  const handleCloseDetailView = () => {
    setShowDetailView(false);
    setSelectedEmployee(null);
  };

  const handleEditEmployee = async (employee: Employee) => {
    setSelectedEmployee(employee);
    setShowEditModal(true);
    setShowDetailView(false);
  };

  const handleSaveEmployee = async (updatedEmployee: Employee) => {
    try {
      console.log('Starting save for employee:', updatedEmployee);
      
      // Extract only the fields that can be updated (exclude id and createdAt)
      const updates: Partial<Omit<Employee, 'id' | 'createdAt'>> = {
        name: updatedEmployee.name,
        age: updatedEmployee.age,
        class: updatedEmployee.class,
        subject: updatedEmployee.subject,
        attendance: updatedEmployee.attendance
      };
      
      console.log('Sending updates:', updates);
      
      await employeeService.updateEmployee(updatedEmployee.id, updates);
      setToastType('success');
      setSuccessMessage(`${updatedEmployee.name} has been updated successfully!`);
      setShowToast(true);
      
      // Close the modal
      setShowEditModal(false);
      setSelectedEmployee(null);
      
      // Reload the employees data to show updated information
      loadEmployees();
    } catch (error) {
      console.error('Error updating employee:', error);
      setToastType('error');
      setSuccessMessage('Failed to update employee. Please try again.');
      setShowToast(true);
    }
  };

  const handleDeleteEmployee = (employee: Employee) => {
    // Set the employee to delete and show confirmation modal
    setEmployeeToDelete(employee);
    setShowConfirmModal(true);
  };

  const confirmDeleteEmployee = async () => {
    if (!employeeToDelete) return;

    try {
      await employeeService.deleteEmployee(employeeToDelete.id);
      setToastType('success');
      setSuccessMessage(`${employeeToDelete.name} has been deleted successfully!`);
      setShowToast(true);
      setShowDetailView(false);
      setEmployeeToDelete(null);
      setTimeout(() => {
        setShowToast(false);
        window.location.reload();
      }, 2000);
    } catch (error) {
      console.error('Error deleting employee:', error);
      setToastType('error');
      setSuccessMessage('Failed to delete employee. Please try again.');
      setShowToast(true);
    }
  };

  const handleFlagEmployee = async (employee: Employee, reason: string, notes: string) => {
    try {
      // In a real app, this would call an API to flag the employee
      console.log('Flagging employee:', employee, 'Reason:', reason, 'Notes:', notes);
      setToastType('warning');
      setSuccessMessage(`${employee.name} has been flagged for: ${reason}`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      console.error('Error flagging employee:', error);
      setToastType('error');
      setSuccessMessage('Failed to flag employee. Please try again.');
      setShowToast(true);
    }
  };

  const handleFlagClick = (employee: Employee) => {
    setSelectedEmployee(employee);
    setShowFlagModal(true);
    setShowDetailView(false);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const response = await employeeService.getEmployees();
      setEmployees(response.employees || []);
    } catch (error) {
      console.error('Error loading employees:', error);
      setToastType('error');
      setSuccessMessage('Failed to load employees. Please try again.');
      setShowToast(true);
      setEmployees([]); // Set empty array on error to prevent undefined errors
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadEmployees();
    setRefreshing(false);
    setToastType('success');
    setSuccessMessage('Data refreshed successfully!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleExport = () => {
    if (!employees || employees.length === 0) {
      setToastType('warning');
      setSuccessMessage('No employee data to export.');
      setShowToast(true);
      return;
    }

    const csvContent = [
      ['ID', 'Name', 'Age', 'Class', 'Subject', 'Attendance'],
      ...employees.map(emp => [emp.id, emp.name, emp.age, emp.class, emp.subject, emp.attendance])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `employees_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    setToastType('success');
    setSuccessMessage('Employee data exported successfully!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const getStatistics = () => {
    if (!employees || employees.length === 0) return { total: 0, avgAttendance: 0, highPerformers: 0, classes: 0 };

    const attendanceValues = employees.map(emp => {
      // Extract numeric value from attendance string (e.g., "85%" -> 85)
      const attendanceStr = emp.attendance || '0%';
      return parseInt(attendanceStr.replace('%', '')) || 0;
    });

    const avgAttendance = Math.round(attendanceValues.reduce((sum, val) => sum + val, 0) / attendanceValues.length);
    const highPerformers = attendanceValues.filter(val => val >= 90).length;
    const uniqueClasses = new Set(employees.map(emp => emp.class).filter(Boolean)).size;

    return { total: employees.length, avgAttendance, highPerformers, classes: uniqueClasses };
  };

  const stats = getStatistics();

  return (
    <div className="space-y-6">
      {/* Success Toast */}
      <Toast
        type={toastType}
        message={successMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />

      {/* Page Header with Statistics */}
      <div className="flex flex-col space-y-6 p-6 sm:p-8">
        {/* Main Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-4 bg-linear-to-br from-primary-500 to-primary-600 rounded-2xl shadow-lg">
              {viewMode === 'tiles' ? (
                <Layout className="w-7 h-7 text-white" />
              ) : (
                <Grid className="w-7 h-7 text-white" />
              )}
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">
                {viewMode === 'grid' ? 'Employee Grid' : 'Employee Tiles'}
              </h1>
              <p className="text-white mt-1">
                {viewMode === 'grid'
                  ? 'Comprehensive data table with advanced filtering and sorting'
                  : 'Beautiful card layout with quick actions'
                }
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-secondary-200 text-secondary-700 rounded-lg hover:bg-secondary-50 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={handleExport}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-secondary-200 text-secondary-700 rounded-lg hover:bg-secondary-50 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
            <button
              onClick={() => setShowAnalytics(!showAnalytics)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md ${showAnalytics
                ? 'bg-indigo-500 text-white border border-indigo-200'
                : 'bg-white border border-secondary-200 text-secondary-700 hover:bg-secondary-50'
                }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Analytics</span>
            </button>
            {showDetailView && (
              <button
                onClick={handleCloseDetailView}
                className="flex items-center space-x-2 px-4 py-2 bg-secondary-100 text-secondary-700 rounded-lg hover:bg-secondary-200 transition-colors duration-200"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to List</span>
              </button>
            )}
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Total Employees</p>
                <p className="text-2xl font-bold text-blue-900 mt-1">{stats.total}</p>
              </div>
              <div className="p-3 bg-blue-500 rounded-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-600 text-sm font-medium">Avg Attendance</p>
                <p className="text-2xl font-bold text-emerald-900 mt-1">{stats.avgAttendance}%</p>
              </div>
              <div className="p-3 bg-emerald-500 rounded-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-600 text-sm font-medium">High Performers</p>
                <p className="text-2xl font-bold text-amber-900 mt-1">{stats.highPerformers}</p>
              </div>
              <div className="p-3 bg-amber-500 rounded-lg">
                <Award className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-600 text-sm font-medium">Active Classes</p>
                <p className="text-2xl font-bold text-purple-900 mt-1">{stats.classes}</p>
              </div>
              <div className="p-3 bg-purple-500 rounded-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Panel */}
      {showAnalytics && (
        <div className="px-6 sm:px-8">
          <AnalyticsPanel employees={employees} />
        </div>
      )}

      {/* Enhanced View Toggle with Add Button */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 sm:px-8">
        <div className="inline-flex items-center bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600 rounded-xl p-1 shadow-sm">
          <a
            href="/employees?view=grid"
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg transition-all duration-200 ${viewMode === 'grid'
              ? 'bg-white/30 text-white shadow-sm backdrop-blur-sm'
              : 'text-secondary-600 hover:text-secondary-900'
              }`}
          >
            <Grid className="w-4 h-4" />
            <span className="font-medium">Grid View</span>
          </a>
          <a
            href="/employees?view=tiles"
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg transition-all duration-200 ${viewMode === 'tiles'
              ? 'bg-white/30 text-white shadow-sm backdrop-blur-sm'
              : 'text-secondary-600 hover:text-secondary-900'
              }`}
          >
            <Layout className="w-4 h-4" />
            <span className="font-medium">Tile View</span>
          </a>
        </div>

        <a
          href="/employees/add"
          className="flex items-center space-x-2 px-4 py-2.5 bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600 text-white rounded-lg hover:opacity-90 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span className="font-medium">Add Employee</span>
        </a>
      </div>

      {/* Employee Views */}
      {!showDetailView && (
        <div className="px-6 sm:px-8">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="flex flex-col items-center space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                <p className="text-secondary-600">Loading employees...</p>
              </div>
            </div>
          ) : employees.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="p-4 bg-secondary-100 rounded-full mb-4">
                <Users className="w-8 h-8 text-secondary-400" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">No employees found</h3>
              <p className="text-secondary-600 mb-4">Get started by adding your first employee</p>
              <a
                href="/employees/add"
                className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                <Plus className="w-4 h-4" />
                <span>Add Employee</span>
              </a>
            </div>
          ) : (
            <>
              {viewMode === 'grid' ? (
                <GridView onEmployeeSelect={handleEmployeeSelect} onEdit={handleEditEmployee} onDelete={handleDeleteEmployee} />
              ) : (
                <TileView onEmployeeSelect={handleEmployeeSelect} onEdit={handleEditEmployee} onDelete={handleDeleteEmployee} />
              )}
            </>
          )}
        </div>
      )}

      {/* Detail View Modal */}
      {showDetailView && selectedEmployee && (
        <DetailView
          employee={selectedEmployee}
          onClose={handleCloseDetailView}
          onEdit={handleEditEmployee}
          onDelete={handleDeleteEmployee}
          onFlag={handleFlagClick}
        />
      )}

      {/* Edit Modal */}
      {showEditModal && selectedEmployee && (
        <EditModal
          employee={selectedEmployee}
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          onSave={handleSaveEmployee}
        />
      )}

      {/* Flag Modal */}
      {showFlagModal && selectedEmployee && (
        <FlagModal
          employee={selectedEmployee}
          isOpen={showFlagModal}
          onClose={() => setShowFlagModal(false)}
          onFlag={handleFlagEmployee}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmDeleteEmployee}
        title="Delete Employee"
        message={`Are you sure you want to delete ${employeeToDelete?.name} from ${employeeToDelete?.class}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default EmployeesPage;
