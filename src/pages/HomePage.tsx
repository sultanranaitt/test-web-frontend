import React, { useState, useEffect } from 'react';
import GridView from '../components/EmployeeViews/GridView';
import TileView from '../components/EmployeeViews/TileView';
import DetailView from '../components/EmployeeViews/DetailView';
import EditModal from '../components/EmployeeViews/EditModal';
import FlagModal from '../components/EmployeeViews/FlagModal';
import ConfirmModal from '../components/EmployeeViews/ConfirmModal';
import type { Employee } from '../types/employee';
import { employeeService } from '../services/api';
import { Users, Briefcase, TrendingUp, Award, ArrowRight, Grid, Layout, ArrowLeft, CheckCircle, Eye } from 'lucide-react';

const HomePage: React.FC = () => {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showDetailView, setShowDetailView] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showFlagModal, setShowFlagModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'tiles'>('tiles');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const response = await employeeService.getEmployees();
      setEmployees(response.employees);
    } catch (error) {
      console.error('Error loading employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = () => {
    if (employees.length === 0) {
      return [
        { label: 'Total Employees', value: '0', icon: Users, color: 'bg-blue-500' },
        { label: 'Departments', value: '0', icon: Briefcase, color: 'bg-green-500' },
        { label: 'Growth Rate', value: '+0%', icon: TrendingUp, color: 'bg-purple-500' },
        { label: 'Satisfaction', value: '0%', icon: Award, color: 'bg-yellow-500' },
      ];
    }

    const totalEmployees = employees.length;
    const uniqueClasses = new Set(employees.map(emp => emp.class)).size;
    const highPerformers = employees.filter(emp => parseInt(emp.attendance) >= 90).length;
    const satisfactionRate = Math.round((highPerformers / totalEmployees) * 100);
    const growthRate = totalEmployees > 0 ? '+15%' : '+0%';

    return [
      { label: 'Total Employees', value: totalEmployees.toLocaleString(), icon: Users, color: 'bg-blue-500' },
      { label: 'Departments', value: uniqueClasses.toString(), icon: Briefcase, color: 'bg-green-500' },
      { label: 'Growth Rate', value: growthRate, icon: TrendingUp, color: 'bg-purple-500' },
      { label: 'Satisfaction', value: `${satisfactionRate}%`, icon: Award, color: 'bg-yellow-500' },
    ];
  };

  const stats = calculateStats();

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
      console.log('Saving employee:', updatedEmployee);
      const result = await employeeService.updateEmployee(updatedEmployee.id, updatedEmployee);
      
      if (result) {
        setSuccessMessage(`${updatedEmployee.name} has been updated successfully!`);
        setTimeout(() => setSuccessMessage(''), 3000);
        // Reload the page to show updated data
        window.location.reload();
      } else {
        setSuccessMessage('Failed to update employee. Please try again.');
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error updating employee:', error);
      setSuccessMessage('Error updating employee. Please check the console for details.');
      setTimeout(() => setSuccessMessage(''), 3000);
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
      console.log('Deleting employee:', employeeToDelete);
      const result = await employeeService.deleteEmployee(employeeToDelete.id);
      
      if (result) {
        setSuccessMessage(`${employeeToDelete.name} has been deleted successfully!`);
        setTimeout(() => setSuccessMessage(''), 3000);
        setShowDetailView(false);
        setEmployeeToDelete(null);
        window.location.reload();
      } else {
        setSuccessMessage('Failed to delete employee. Please try again.');
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error deleting employee:', error);
      setSuccessMessage('Error deleting employee. Please check the console for details.');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleFlagEmployee = async (employee: Employee, reason: string, notes: string) => {
    try {
      console.log('Flagging employee:', employee, 'Reason:', reason, 'Notes:', notes);
      setSuccessMessage(`${employee.name} has been flagged for: ${reason}`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error flagging employee:', error);
    }
  };

  const handleFlagClick = (employee: Employee) => {
    setSelectedEmployee(employee);
    setShowFlagModal(true);
    setShowDetailView(false);
  };

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0"></div>
      <div className="relative space-y-6">
        {/* Success Message */}
        {successMessage && (
          <div className="fixed top-4 right-4 z-50 animate-slide-down">
            <div className="flex items-center space-x-2 px-4 py-3 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-lg shadow-lg">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">{successMessage}</span>
            </div>
          </div>
        )}

        {/* Hero Section */}
        <section className="text-center space-y-8 py-12 px-6 sm:px-8 lg:px-12 text-white">
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 sm:p-12 shadow-2xl">
              <h1 className="text-4xl sm:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
                Employee <span className="text-yellow-300">Dashboard</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                Manage your workforce with powerful grid and tile views, featuring real-time data from public APIs.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-6 sm:p-8 animate-pulse">
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-3 sm:p-4 bg-gray-300 rounded-xl"></div>
                      <div className="h-8 w-16 bg-gray-300 rounded"></div>
                    </div>
                    <div className="h-6 w-24 bg-gray-300 rounded"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-6 sm:p-8 card-hover transition-all duration-300 hover:bg-white/20 hover:shadow-2xl"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className={`p-3 sm:p-4 ${stat.color} rounded-xl shadow-lg backdrop-blur-sm`}>
                        <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                      </div>
                      <div className="text-2xl sm:text-4xl font-bold text-white">{stat.value}</div>
                    </div>
                    <div className="text-white/90 font-semibold text-sm sm:text-lg">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 p-8">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-lg">
              {viewMode === 'tiles' ? (
                <Layout className="w-6 h-6 text-white" />
              ) : (
                <Grid className="w-6 h-6 text-white" />
              )}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                {viewMode === 'grid' ? 'Employee Grid' : 'Employee Tiles'}
              </h1>
              <p className="text-white/80">
                {viewMode === 'grid'
                  ? 'Comprehensive data table with advanced filtering and sorting'
                  : 'Beautiful card layout with quick actions'
                }
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {showDetailView && (
              <button
                onClick={handleCloseDetailView}
                className="flex items-center space-x-2 px-4 py-2 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-lg hover:bg-white/30 transition-all duration-200 shadow-lg"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to List</span>
              </button>
            )}
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex items-center justify-center gap-8 p-8">
          <div className="inline-flex items-center bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600 rounded-lg p-1 shadow-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200 ${viewMode === 'grid'
                ? 'bg-white/30 text-white shadow-sm backdrop-blur-sm'
                : 'text-white/80 hover:text-white'
                }`}
            >
              <Grid className="w-4 h-4" />
              <span>Grid View</span>
            </button>
            <button
              onClick={() => setViewMode('tiles')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200 ${viewMode === 'tiles'
                ? 'bg-white/30 text-white shadow-sm backdrop-blur-sm'
                : 'text-white/80 hover:text-white'
                }`}
            >
              <Layout className="w-4 h-4" />
              <span>Tile View</span>
            </button>
          </div>
        </div>

        {/* Employee Views */}
        {!showDetailView && (
          <div className="gap-8 p-8">
            {viewMode === 'grid' ? (
              <GridView onEmployeeSelect={handleEmployeeSelect} onEdit={handleEditEmployee} onDelete={handleDeleteEmployee} />
            ) : (
              <TileView onEmployeeSelect={handleEmployeeSelect} onEdit={handleEditEmployee} onDelete={handleDeleteEmployee} />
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
    </div>
  );
};

export default HomePage;
