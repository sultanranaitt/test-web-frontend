import React, { useState, useEffect, useRef } from 'react';
import type { Employee } from '../../types/employee';
import { employeeService } from '../../services/api';
import { Search, Edit, Trash2, ChevronDown, ChevronLeft, ChevronRight, X, Users, Calendar, Award, Target, Filter, Eye } from 'lucide-react';
import FilterPanel from './FilterPanel';

interface TileViewProps {
    onEmployeeSelect: (employee: Employee) => void;
    onEdit?: (employee: Employee) => void;
    onDelete?: (employee: Employee) => void;
}

const TileView: React.FC<TileViewProps> = ({ onEmployeeSelect, onEdit, onDelete }) => {
    const [allEmployees, setAllEmployees] = useState<Employee[]>([]);
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalEmployees, setTotalEmployees] = useState(0);
    const [showFilterPanel, setShowFilterPanel] = useState(false);
    const [filters, setFilters] = useState({
        name: '',
        ageRange: ''
    });
    const filterButtonRef = useRef<HTMLButtonElement>(null);


    useEffect(() => {
        loadAllEmployees();
    }, []);

    useEffect(() => {
        applyFiltersAndSearch();
    }, [searchTerm, currentPage, allEmployees, filters]);

    const loadAllEmployees = async () => {
        setLoading(true);
        try {
            // Load all employees at once for proper search functionality
            const response = await employeeService.getEmployees();
            setAllEmployees(response.employees);
            setTotalEmployees(response.employees.length);
        } catch (error) {
            console.error('Error loading employees:', error);
        } finally {
            setLoading(false);
        }
    };

    const applyFiltersAndSearch = () => {
        let filteredData = [...allEmployees];

        // Apply search filter
        if (searchTerm) {
            filteredData = filteredData.filter((emp: Employee) =>
                Object.values(emp).some(value =>
                    value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
                )
            );
        }

        // Apply advanced filters
        if (filters.name) {
            filteredData = filteredData.filter(emp => 
                emp.name.toLowerCase().includes(filters.name.toLowerCase())
            );
        }

        if (filters.ageRange) {
            const [min, max] = filters.ageRange.split('-').map(v => parseInt(v));
            filteredData = filteredData.filter(emp => {
                if (max && emp.age > max) return false;
                if (min && emp.age < min) return false;
                return true;
            });
        }

        // Apply pagination
        const startIndex = (currentPage - 1) * 10;
        const endIndex = startIndex + 10;
        const paginatedData = filteredData.slice(startIndex, endIndex);

        setEmployees(paginatedData);
        setTotalPages(Math.ceil(filteredData.length / 10));
        setTotalEmployees(filteredData.length);
    };

    const getStatusColor = (attendance: string) => {
        const attendanceNum = parseInt(attendance.replace('%', ''));
        if (attendanceNum >= 90) return 'bg-green-100 text-green-800 border-green-200';
        if (attendanceNum >= 75) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        return 'bg-red-100 text-red-800 border-red-200';
    };

    const getRandomAvatar = (employeeId: string) => {
        // Use a deterministic seed based on employee ID for consistent avatars
        const seed = `employee-${employeeId}`;
        return `https://picsum.photos/seed/${seed}/400/200.jpg`;
    };

    const handleClearSearch = () => {
        setSearchTerm('');
    };

    const toggleCardExpansion = (employeeId: string) => {
        setExpandedCards(prev => {
            // If clicking the same card that's already expanded, close it
            if (prev.has(employeeId)) {
                return new Set();
            }
            // Otherwise, close all cards and expand only the clicked one
            return new Set([employeeId]);
        });
    };

    const handleAction = async (action: string, employee: Employee) => {
        switch (action) {
            case 'view':
                onEmployeeSelect(employee);
                break;
            case 'edit':
                onEdit?.(employee);
                break;
            case 'delete':
                onDelete?.(employee);
                break;
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    const EmployeeCard: React.FC<{ employee: Employee }> = ({ employee }) => {
        const isExpanded = expandedCards.has(employee.id);

        return (
            <div
                className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-secondary-100 overflow-hidden cursor-pointer animate-fade-in hover:border-primary-300 h-fit"
                onClick={() => toggleCardExpansion(employee.id)}
            >
                {/* Card Header */}
                <div className="relative h-32 sm:h-40 overflow-hidden">
                    {/* Background Image */}
                    <img
                        src={getRandomAvatar(employee.id)}
                        alt={`${employee.name} background`}
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    {/* Overlay for text readability */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent"></div>

                    {/* Status Badge */}
                    <div className="absolute top-2 right-2">
                        <span className={`inline-flex px-2 py-0.5 sm:py-1 text-xs font-semibold rounded-full border backdrop-blur-sm ${getStatusColor(employee.attendance)} animate-slide-down`}>
                            {employee.attendance}
                        </span>
                    </div>

                    {/* Employee Info */}
                    <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                        <h3 className="font-bold text-sm sm:text-lg text-white truncate animate-slide-right drop-shadow-lg">{employee.name}</h3>
                        <p className="text-xs sm:text-sm text-white/90 truncate mt-1 drop-shadow-md">{employee.class} • Age {employee.age}</p>
                    </div>
                </div>

                {/* Card Body */}
                <div className="p-3 sm:p-4 flex flex-col">
                    {/* Always visible: Subjects with icon */}
                    <div className="flex items-center space-x-2 text-xs sm:text-sm text-secondary-600 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                        <Award className="w-3 h-3 sm:w-4 sm:h-4 text-secondary-400 group-hover:text-primary-500" />
                        <span className="font-medium truncate">{employee.subject}</span>
                    </div>

                    {/* Expandable content */}
                    {isExpanded && (
                        <div className="mt-4 space-y-3 animate-slide-down gap-6">
                            <div className="flex items-center justify-between text-xs sm:text-sm">
                                <div className="flex items-center space-x-2 text-secondary-600 hover:text-primary-600 transition-colors duration-300">
                                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                                    <span className="font-medium">Age:</span>
                                    <span>{employee.age}</span>
                                </div>
                                <div className="flex items-center space-x-2 text-secondary-900 font-semibold hover:text-primary-600 transition-colors duration-300">
                                    <Target className="w-3 h-3 sm:w-4 sm:h-4" />
                                    <span className="font-medium">Attendance:</span>
                                    <span>{employee.attendance}</span>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2 text-xs sm:text-sm text-secondary-600 hover:text-primary-600 transition-colors duration-300">
                                <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                                <span className="font-medium">Class:</span>
                                <span>{employee.class}</span>
                            </div>
                        </div>
                    )}

                    {/* Expand/Collapse indicator */}
                    <div className="flex items-center justify-center pt-3 mt-2">
                        <ChevronDown
                            className={`w-4 h-4 sm:w-5 sm:h-5 text-secondary-400 group-hover:text-primary-600 transition-all duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                        />
                    </div>

                    {/* Action Buttons - only shown when expanded */}
                    {isExpanded && (
                        <div
                            className="flex items-center justify-end pt-3 mt-2 border-t border-secondary-100 animate-slide-up"
                            onClick={(e) => e.stopPropagation()}
                        >

                            <div className="flex space-x-0.5 sm:space-x-1 gap-6">
                                <button
                                    onClick={() => handleAction('view', employee)}
                                    className="p-1.5 sm:p-2 text-secondary-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                                    title="View Details"
                                >
                                    <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                                <button
                                    onClick={() => handleAction('edit', employee)}
                                    className="p-1.5 sm:p-2 text-secondary-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                                    title="Edit"
                                >
                                    <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                                <button
                                    onClick={() => handleAction('delete', employee)}
                                    className="p-1.5 sm:p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                                    title="Delete"
                                >
                                    <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between gap-4">
                <h2 className="text-xl sm:text-2xl font-bold text-white">Employee Tiles</h2>

                <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row items-center gap-3">
                    {/* Enhanced Search */}
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        <input
                            type="text"
                            placeholder="Search by name, class, subjects..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9 sm:pl-10 pr-8 sm:pr-10 py-2 w-full text-white border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm sm:text-base"
                        />
                        {searchTerm && (
                            <button
                                onClick={handleClearSearch}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-white hover:text-black"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {/* Quick Filters */}
                    <div className="flex items-center space-x-2">
                        <button
                            ref={filterButtonRef}
                            onClick={() => setShowFilterPanel(true)}
                            className="h-10 px-3 text-xs font-medium bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600 text-white rounded-lg hover:opacity-90 transition-all duration-200 relative"
                        >
                            <Filter className="w-3 h-3 inline mr-1" />
                            Filter
                            {Object.values(filters).some(value => value !== '') && (
                                <span className="absolute -top-1 -right-1 w-2 h-2 bg-purple-500 rounded-full"></span>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Employee Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 items-start">
                {employees.map((employee) => (
                    <EmployeeCard key={employee.id} employee={employee} />
                ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between">
                <div className="text-sm text-white">
                    Showing {employees.length} of {totalEmployees} employees
                </div>
                <div className="flex items-center space-x-2 p-2 rounded-md bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600">
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="p-2 text-white hover:text-secondary-900 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg hover:bg-secondary-100 transition-colors duration-200"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-3 py-1 text-sm font-medium text-white bg-secondary-100 rounded-lg">
                        {currentPage} / {totalPages}
                    </span>
                    <button
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="p-2 text-white hover:text-secondary-900 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg hover:bg-secondary-100 transition-colors duration-200"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Filter Panel */}
            <FilterPanel
                isOpen={showFilterPanel}
                onClose={() => setShowFilterPanel(false)}
                onFilter={(newFilters) => {
                    setFilters(newFilters);
                    setCurrentPage(1); // Reset to first page when filters change
                }}
                currentFilters={filters}
                buttonRef={filterButtonRef}
            />
        </div>
    );
};

export default TileView;
