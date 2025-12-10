import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Users, Home } from 'lucide-react';
import DetailView from '../components/EmployeeViews/DetailView';
import { employeeService } from '../services/api';
import type { Employee } from '../types/employee';

const EmployeeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadEmployee = async () => {
      if (!id) {
        setError('Employee ID not provided');
        setLoading(false);
        return;
      }

      try {
        const employeeData = await employeeService.getEmployeeById(id);
        if (employeeData) {
          setEmployee(employeeData);
        } else {
          setError('Employee not found');
        }
      } catch (err) {
        setError('Failed to load employee data');
        console.error('Error loading employee:', err);
      } finally {
        setLoading(false);
      }
    };

    loadEmployee();
  }, [id]);

  const handleClose = () => {
    navigate('/employees');
  };

  const handleEdit = (emp: Employee) => {
    // Navigate to edit page or open edit modal
    navigate(`/employees/${emp.id}/edit`);
  };

  const handleDelete = async (emp: Employee) => {
    if (window.confirm(`Are you sure you want to delete ${emp.name}? This action cannot be undone.`)) {
      try {
        await employeeService.deleteEmployee(emp.id);
        navigate('/employees');
      } catch (err) {
        console.error('Error deleting employee:', err);
        setError('Failed to delete employee');
      }
    }
  };

  const handleFlag = (emp: Employee) => {
    // Implement flag functionality - could open a modal or navigate to flag page
    console.log('Flag employee:', emp);
    // For now, just show an alert
    alert(`Flag functionality for ${emp.name} will be implemented soon.`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative flex flex-col items-center space-y-6">
          <div className="relative">
            <div className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-16 h-16 sm:w-20 sm:h-20 border-4 border-transparent border-b-purple-300 rounded-full animate-spin animation-delay-150"></div>
          </div>
          <div className="text-center space-y-2">
            <p className="text-white text-lg font-medium">Loading employee details...</p>
            <p className="text-white/70 text-sm">Please wait while we fetch the information</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative text-center space-y-6 max-w-md mx-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-red-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Employee Not Found</h2>
            <p className="text-white/80 mb-6">{error || 'The employee you\'re looking for doesn\'t exist or has been removed.'}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/employees"
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-white text-purple-600 rounded-xl hover:bg-white/90 transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
              >
                <Home className="w-4 h-4" />
                <span>Back to Employees</span>
              </Link>
              <button
                onClick={() => window.history.back()}
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all duration-200 font-medium border border-white/20"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Go Back</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600">
      <div className="absolute inset-0 bg-black/10"></div>
      
      {/* Enhanced Header */}
      <div className="relative border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link
                to="/employees"
                className="flex items-center space-x-2 px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/20"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Employees</span>
              </Link>
              <div className="h-6 w-px bg-white/20"></div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-white/80" />
                <span className="text-white font-medium">Employee Details</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleEdit(employee)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Edit className="w-4 h-4" />
                <span className="hidden sm:inline">Edit</span>
              </button>
              <button
                onClick={() => handleDelete(employee)}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Trash2 className="w-4 h-4" />
                <span className="hidden sm:inline">Delete</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DetailView
          employee={employee}
          onClose={handleClose}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onFlag={handleFlag}
        />
      </div>
    </div>
  );
};

export default EmployeeDetailPage;
