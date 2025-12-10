import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeeService } from '../services/api';
import { ArrowLeft, Save, X, Users, Calendar, Award, BookOpen, Target, Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';

// Interface for form data that includes additional fields not in Employee type
interface EmployeeFormData {
  name: string;
  age: number;
  class: string;
  subject: string; // Changed from subjects to match Employee type
  attendance: number; // Changed from string to number
  email: string;
  password: string;
}

const AddEmployeePage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<EmployeeFormData>({
    name: '',
    age: 15,
    class: '',
    subject: '',
    attendance: 100,
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState<'weak' | 'medium' | 'strong' | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const availableSubjects = ['Math', 'Science', 'English', 'History', 'Geography', 'Physics', 'Chemistry', 'Biology'];

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const calculatePasswordStrength = (password: string): 'weak' | 'medium' | 'strong' => {
    if (password.length < 6) return 'weak';
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    const score = [hasLower, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;
    if (score >= 3 && password.length >= 8) return 'strong';
    if (score >= 2 && password.length >= 6) return 'medium';
    return 'weak';
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const password = e.target.value;
    setFormData(prev => ({ ...prev, password }));
    setPasswordStrength(calculatePasswordStrength(password));

    if (password.length > 0) {
      const strength = calculatePasswordStrength(password);
      if (strength === 'weak') {
        setFieldErrors(prev => ({ ...prev, password: 'Password is too weak' }));
      } else {
        setFieldErrors(prev => {
          const { password, ...rest } = prev;
          return rest;
        });
      }
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value;
    setFormData(prev => ({ ...prev, email }));

    if (email.length > 0 && !validateEmail(email)) {
      setFieldErrors(prev => ({ ...prev, email: 'Please enter a valid email address' }));
    } else {
      setFieldErrors(prev => {
        const { email, ...rest } = prev;
        return rest;
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' || name === 'attendance' ? Number(value) : value,
    }));
  };

  const handleSubjectsChange = (subject: string) => {
    const currentSubjects = formData.subject.split(', ').filter((s: string) => s);
    const newSubjects = currentSubjects.includes(subject)
      ? currentSubjects.filter((s: string) => s !== subject)
      : [...currentSubjects, subject];

    // Join with comma and space for display, but send as single string to backend
    const subjectsString = newSubjects.join(', ');
    setFormData(prev => ({
      ...prev,
      subject: subjectsString,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.subject || !formData.email || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    if (!validateEmail(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (passwordStrength === 'weak') {
      setError('Please choose a stronger password');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Prepare employee data for API
      const employeeData = {
        name: formData.name,
        age: formData.age,
        class: formData.class,
        subject: formData.subject, // Send as string (comma-separated if multiple)
        attendance: formData.attendance.toString(), // Convert number to string for Employee type
        email: formData.email,
        password: formData.password,
      };

      await employeeService.createEmployee(employeeData);
      navigate('/employees');
    } catch (err) {
      setError('Failed to create employee. Please try again.');
      console.error('Error creating employee:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/employees');
  };

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0"></div>
      <div className="relative py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={handleCancel}
              className="flex items-center space-x-2 text-white/90 hover:text-white transition-colors duration-200 mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Employees</span>
            </button>
            <h1 className="text-3xl font-bold text-white mb-2">Add New Employee</h1>
            <p className="text-white/80">Fill in the details below to add a new employee to the system.</p>
          </div>

          {/* Form */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-500/20 backdrop-blur-md border border-red-500/30 rounded-lg">
                <p className="text-red-200">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information Section */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Users className="w-5 h-5 text-white/80" />
                  <h2 className="text-xl font-semibold text-white">Personal Information</h2>
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/90 mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3 py-3 border border-white/30 bg-white/20 placeholder-white/50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 backdrop-blur-sm transition-all duration-200"
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleEmailChange}
                      className={`w-full pl-10 pr-3 py-3 border bg-white/20 placeholder-white/50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm transition-all duration-200 ${fieldErrors.email ? 'border-red-500/50 focus:border-red-500/50' : 'border-white/30 focus:border-white/50'
                        }`}
                      placeholder="employee@example.com"
                      required
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="mt-1 text-sm text-red-300">{fieldErrors.email}</p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-white/90 mb-2">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handlePasswordChange}
                      className={`w-full pl-10 pr-10 py-3 border bg-white/20 placeholder-white/50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm transition-all duration-200 ${fieldErrors.password ? 'border-red-500/50 focus:border-red-500/50' : 'border-white/30 focus:border-white/50'
                        }`}
                      placeholder="Create a strong password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white/80 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>

                  {/* Password Strength Indicator */}
                  {formData.password && (
                    <div className="mt-2">
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${passwordStrength === 'weak' ? 'bg-red-500 w-1/3' :
                              passwordStrength === 'medium' ? 'bg-yellow-500 w-2/3' :
                                'bg-green-500 w-full'
                              }`}
                          />
                        </div>
                        <span className={`text-xs font-medium ${passwordStrength === 'weak' ? 'text-red-300' :
                          passwordStrength === 'medium' ? 'text-yellow-300' :
                            'text-green-300'
                          }`}>
                          {passwordStrength?.toUpperCase() || ''}
                        </span>
                      </div>
                      {fieldErrors.password && (
                        <p className="mt-1 text-sm text-red-300">{fieldErrors.password}</p>
                      )}
                      <p className="mt-1 text-xs text-white/60">
                        Use 8+ characters with uppercase, lowercase, numbers, and symbols
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Academic Information Section */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Award className="w-5 h-5 text-white/80" />
                  <h2 className="text-xl font-semibold text-white">Academic Information</h2>
                </div>

                {/* Age and Class */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="age" className="block text-sm font-medium text-white/90 mb-2">
                      Age *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                      <input
                        type="number"
                        id="age"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        min="15"
                        max="100"
                        className="w-full pl-10 pr-3 py-3 border border-white/30 bg-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 backdrop-blur-sm transition-all duration-200"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="class" className="block text-sm font-medium text-white/90 mb-2">
                      Class *
                    </label>
                    <div className="relative">
                      <Award className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                      <input
                        type="text"
                        id="class"
                        name="class"
                        value={formData.class}
                        onChange={handleChange}
                        className="w-full pl-10 pr-3 py-3 border border-white/30 bg-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 backdrop-blur-sm transition-all duration-200"
                        placeholder="Enter class name"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Subjects */}
                <div>
                  <label className="block text-sm font-medium text-white/90 mb-2">
                    Subjects *
                  </label>
                  <div className="relative">
                    <BookOpen className="absolute left-3 top-3 w-5 h-5 text-white/60" />
                    <div className="pl-10">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {availableSubjects.map(subject => (
                          <button
                            key={subject}
                            type="button"
                            onClick={() => handleSubjectsChange(subject)}
                            className={`px-4 py-2 rounded-lg border transition-all duration-200 ${formData.subject.includes(subject)
                              ? 'bg-white/30 border-white/40 text-white'
                              : 'bg-white/10 border-white/20 text-white/80 hover:bg-white/20'
                              }`}
                          >
                            {subject}
                          </button>
                        ))}
                      </div>
                      {formData.subject && (
                        <div className="p-3 bg-white/10 backdrop-blur-sm rounded-lg">
                          <p className="text-sm text-white/80">Selected subjects:</p>
                          <p className="text-sm font-medium text-white">{formData.subject}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Attendance */}
                <div>
                  <label htmlFor="attendance" className="block text-sm font-medium text-white/90 mb-2">
                    Attendance Percentage *
                  </label>
                  <div className="relative">
                    <Target className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                    <input
                      type="number"
                      id="attendance"
                      name="attendance"
                      value={formData.attendance}
                      onChange={handleChange}
                      min="0"
                      max="100"
                      className="w-full pl-10 pr-3 py-3 border border-white/30 bg-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 backdrop-blur-sm transition-all duration-200"
                      required
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60">%</span>
                  </div>
                </div>
              </div>

              {/* Security Notice */}
              <div className="mt-8 p-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-green-400 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-white mb-1">Security & Privacy</h3>
                    <p className="text-xs text-white/70">
                      Your data is protected with industry-standard encryption. We respect your privacy and never share personal information with third parties without consent.
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-white/20">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex items-center space-x-2 px-6 py-3 border border-white/30 text-white rounded-lg hover:bg-white/20 transition-all duration-200"
                  disabled={loading}
                >
                  <X className="w-5 h-5" />
                  <span>Cancel</span>
                </button>
                <button
                  type="submit"
                  className="flex items-center space-x-2 px-6 py-3 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-lg hover:bg-white/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={loading}
                >
                  <Save className="w-5 h-5" />
                  <span>{loading ? 'Saving...' : 'Save Employee'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEmployeePage;
