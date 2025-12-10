import React, { useState, useEffect, useRef } from 'react';
import type { Employee } from '../../types/employee';
import { employeeService } from '../../services/api';
import { Search, Filter, ChevronLeft, ChevronRight, ArrowUpDown, Eye, Edit, Trash2, X, Calendar, Users, Award, Target, Download, Printer, CheckSquare, Square, MoreVertical, RefreshCw } from 'lucide-react';
import FilterPanel from './FilterPanel';

interface GridViewProps {
  onEmployeeSelect: (employee: Employee) => void;
  onEdit?: (employee: Employee) => void;
  onDelete?: (employee: Employee) => void;
}

interface ColumnConfig {
  key: keyof Employee | 'actions';
  label: string;
  sortable: boolean;
  resizable: boolean;
  width?: string;
  visible: boolean;
}

const GridView: React.FC<GridViewProps> = ({ onEmployeeSelect, onEdit, onDelete }) => {
  const filterButtonRef = useRef<HTMLButtonElement>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  const [allEmployees, setAllEmployees] = useState<Employee[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [sortField, setSortField] = useState<keyof Employee>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [selectedEmployees, setSelectedEmployees] = useState<Set<string>>(new Set());
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [showColumnSettings, setShowColumnSettings] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filters, setFilters] = useState({
    name: '',
    ageRange: ''
  });

  const [columns, setColumns] = useState<ColumnConfig[]>([
    { key: 'id', label: 'ID', sortable: true, resizable: true, width: '60px', visible: true },
    { key: 'name', label: 'Name', sortable: true, resizable: true, width: '200px', visible: true },
    { key: 'age', label: 'Age', sortable: true, resizable: true, width: '80px', visible: true },
    { key: 'class', label: 'Class', sortable: true, resizable: true, width: '120px', visible: true },
    { key: 'subject', label: 'Subject', sortable: false, resizable: true, width: '150px', visible: true },
    { key: 'attendance', label: 'Attendance', sortable: true, resizable: true, width: '120px', visible: true },
    { key: 'actions', label: 'Actions', sortable: false, resizable: false, width: '120px', visible: true }
  ]);

  useEffect(() => {
    loadAllEmployees();
  }, []);

  useEffect(() => {
    applyFiltersAndSearch();
  }, [searchTerm, sortField, sortDirection, filters, currentPage, allEmployees]);

  useEffect(() => {
    setShowBulkActions(selectedEmployees.size > 0);
  }, [selectedEmployees]);

  const applyFilters = (employee: Employee): boolean => {
    // Name filter - case insensitive partial match
    if (filters.name && !employee.name.toLowerCase().includes(filters.name.toLowerCase())) return false;

    // Age range filter
    if (filters.ageRange) {
      const [min, max] = filters.ageRange.split('-').map(v => parseInt(v));
      if (max && employee.age > max) return false;
      if (min && employee.age < min) return false;
    }

    return true;
  };

  const loadAllEmployees = async () => {
    setLoading(true);
    try {
      const response = await employeeService.getEmployees();
      setAllEmployees(response.employees);
    } catch (error) {
      console.error('Error loading employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshData = async () => {
    setIsRefreshing(true);
    await loadAllEmployees();
    setIsRefreshing(false);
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
    filteredData = filteredData.filter(applyFilters);

    // Apply sorting
    filteredData.sort((a: Employee, b: Employee) => {
      const aValue = a[sortField];
      const bValue = b[sortField];

      if (aValue === undefined || bValue === undefined) return 0;

      let comparison = 0;
      if (aValue < bValue) comparison = -1;
      if (aValue > bValue) comparison = 1;

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    // Apply pagination
    const startIndex = (currentPage - 1) * 10;
    const endIndex = startIndex + 10;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    setEmployees(paginatedData);
    setTotalPages(Math.ceil(filteredData.length / 10));
  };

  const handleSort = (field: keyof Employee) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getStatusColor = (attendance: string) => {
    const attendanceNum = parseInt(attendance.replace('%', ''));
    if (attendanceNum >= 90) return 'bg-green-100 text-green-800';
    if (attendanceNum >= 75) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const getRandomAvatar = (employeeId: string) => {
    // Use a deterministic seed based on employee ID for consistent avatars
    const seed = `employee-${employeeId}`;
    return `https://picsum.photos/seed/${seed}/40/40.jpg`;
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    if (term && !searchHistory.includes(term)) {
      setSearchHistory(prev => [term, ...prev.slice(0, 4)]);
    }
  };

  const toggleEmployeeSelection = (employeeId: string) => {
    setSelectedEmployees(prev => {
      const newSet = new Set(prev);
      if (newSet.has(employeeId)) {
        newSet.delete(employeeId);
      } else {
        newSet.add(employeeId);
      }
      return newSet;
    });
  };

  const toggleAllEmployeesSelection = () => {
    if (selectedEmployees.size === employees.length) {
      setSelectedEmployees(new Set());
    } else {
      setSelectedEmployees(new Set(employees.map(emp => emp.id)));
    }
  };

  const handleBulkAction = async (action: string) => {
    switch (action) {
      case 'delete':
        const selectedEmps = employees.filter(emp => selectedEmployees.has(emp.id));
        for (const emp of selectedEmps) {
          await onDelete?.(emp);
        }
        setSelectedEmployees(new Set());
        break;
      case 'export':
        exportSelectedData();
        break;
    }
  };

  const exportToCSV = (data: Employee[]) => {
    const headers = ['ID', 'Name', 'Age', 'Class', 'Subject', 'Attendance'];
    const csvContent = [
      headers.join(','),
      ...data.map(emp => [emp.id, emp.name, emp.age, emp.class, emp.subject, emp.attendance].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `employees_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const exportSelectedData = () => {
    const selectedData = employees.filter(emp => selectedEmployees.has(emp.id));
    exportToCSV(selectedData);
  };

  const exportAllData = () => {
    exportToCSV(allEmployees);
  };

  const printTable = () => {
    const printWindow = window.open('', '', 'height=600,width=800');
    if (printWindow) {
      const tableHTML = tableRef.current?.outerHTML || '';
      printWindow.document.write(`
        <html>
          <head>
            <title>Employee Report</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              table { border-collapse: collapse; width: 100%; }
              th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
              th { background-color: #f2f2f2; }
            </style>
          </head>
          <body>
            <h1>Employee Report</h1>
            <p>Generated on: ${new Date().toLocaleString()}</p>
            ${tableHTML}
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [swipeDirection, setSwipeDirection] = useState<string | null>(null);

  // Touch gesture handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchEnd(null);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (employeeId: string) => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      // Swipe left to select/deselect
      toggleEmployeeSelection(employeeId);
      setSwipeDirection('left');
    } else if (isRightSwipe) {
      // Swipe right to view details
      handleAction('view', employees.find(emp => emp.id === employeeId)!);
      setSwipeDirection('right');
    }

    setTimeout(() => setSwipeDirection(null), 300);
  };

  const toggleColumnVisibility = (columnKey: keyof Employee | 'actions') => {
    setColumns(prev => prev.map(col =>
      col.key === columnKey ? { ...col, visible: !col.visible } : col
    ));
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

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Enhanced Header */}
      <div className="p-4 sm:p-6 border-b border-secondary-200">
        <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <h2 className="text-xl sm:text-2xl font-bold text-secondary-900">Employee Grid</h2>
            <button
              onClick={refreshData}
              disabled={isRefreshing}
              className="p-2 text-secondary-600 hover:text-secondary-800 hover:bg-secondary-100 rounded-lg transition-colors duration-200 disabled:opacity-50"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 sm:w-5 sm:h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>

          <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row gap-3">
            {/* Enhanced Search with History */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-secondary-400" />
              <input
                type="text"
                placeholder="Search by name, class, subjects..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-9 sm:pl-10 pr-8 sm:pr-10 py-2 w-full border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm sm:text-base"
              />
              {searchTerm && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-secondary-400 hover:text-secondary-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              {searchHistory.length > 0 && !searchTerm && (
                <div className="absolute top-full mt-1 w-full bg-white border border-secondary-200 rounded-lg shadow-lg z-10">
                  <div className="p-2 text-xs text-secondary-500 font-medium">Recent Searches</div>
                  {searchHistory.map((term, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(term)}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-secondary-50 transition-colors duration-200"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              {/* Export Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowColumnSettings(!showColumnSettings)}
                  className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 border border-secondary-200 rounded-lg hover:bg-secondary-50 transition-colors duration-200 text-sm sm:text-base"
                >
                  <MoreVertical className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-600" />
                  <span className="hidden sm:inline">Actions</span>
                </button>
                {showColumnSettings && (
                  <div className="absolute right-0 top-full mt-1 w-56 bg-white border border-secondary-200 rounded-lg shadow-lg z-20">
                    <div className="p-3 border-b border-secondary-100">
                      <h3 className="text-sm font-semibold text-secondary-900">Actions & Settings</h3>
                    </div>
                    <div className="py-1">
                      <button
                        onClick={exportAllData}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-secondary-50 transition-colors duration-200 flex items-center space-x-2"
                      >
                        <Download className="w-4 h-4" />
                        <span>Export All Data</span>
                      </button>
                      <button
                        onClick={printTable}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-secondary-50 transition-colors duration-200 flex items-center space-x-2"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Print Table</span>
                      </button>
                      <div className="border-t border-secondary-100 my-1"></div>
                      <div className="px-4 py-2">
                        <h4 className="text-xs font-semibold text-secondary-500 uppercase tracking-wider mb-2">Column Visibility</h4>
                      </div>
                      <div className="max-h-48 overflow-y-auto">
                        {columns.map((column) => (
                          <label
                            key={column.key}
                            className="flex items-center justify-between px-4 py-2 hover:bg-secondary-50 cursor-pointer transition-colors duration-200"
                          >
                            <span className="text-sm text-secondary-700">{column.label}</span>
                            <input
                              type="checkbox"
                              checked={column.visible}
                              onChange={() => toggleColumnVisibility(column.key)}
                              className="w-4 h-4 text-primary-600 focus:ring-primary-500 focus:ring-2"
                              disabled={column.key === 'actions'}
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Filter Button */}
              <button
                ref={filterButtonRef}
                onClick={() => setShowFilterPanel(true)}
                className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 border border-secondary-200 rounded-lg hover:bg-secondary-50 transition-colors duration-200 text-sm sm:text-base relative"
              >
                <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-600" />
                <span className="hidden sm:inline">Filter</span>
                {Object.values(filters).some(value => value !== '') && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary-500 rounded-full"></span>
                  )}
              </button>
            </div>
          </div>
        </div>

        {/* Bulk Actions Bar */}
        {showBulkActions && (
          <div className="mt-4 p-3 bg-primary-50 border border-primary-200 rounded-lg flex items-center justify-between animate-slide-down">
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-primary-900">
                {selectedEmployees.size} employee{selectedEmployees.size !== 1 ? 's' : ''} selected
              </span>
              <button
                onClick={() => setSelectedEmployees(new Set())}
                className="text-sm text-primary-600 hover:text-primary-800"
              >
                Clear selection
              </button>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleBulkAction('export')}
                className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                <Download className="w-3 h-3" />
                <span>Export</span>
              </button>
              <button
                onClick={() => handleBulkAction('delete')}
                className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
              >
                <Trash2 className="w-3 h-3" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Table with Mobile Optimizations */}
      <div className="overflow-x-auto">
        <div className="min-w-[600px] sm:min-w-0">
          <table ref={tableRef} className="w-full">
            <thead className="bg-secondary-50 border-b border-secondary-200 sticky top-0 z-10">
              <tr>
                {/* Bulk Selection Column */}
                <th className="w-8 sm:w-10 min-w-8 sm:min-w-10 max-w-8 sm:max-w-10 px-1 sm:px-2 py-3 text-left">
                  <button
                    onClick={toggleAllEmployeesSelection}
                    className="p-1 text-secondary-600 hover:text-secondary-800 transition-colors duration-200 sm:p-2"
                    title={selectedEmployees.size === employees.length ? 'Deselect All' : 'Select All'}
                  >
                    {selectedEmployees.size === employees.length && employees.length > 0 ? (
                      <CheckSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                    ) : (
                      <Square className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                  </button>
                </th>

                {columns.filter(col => col.visible).map((column) => (
                  <th
                    key={column.key}
                    className={`px-1 sm:px-2 py-3 text-left text-xs font-medium text-secondary-700 uppercase tracking-wider ${column.sortable ? 'cursor-pointer hover:bg-secondary-100' : ''
                      }`}
                    style={{ width: column.width }}
                    onClick={() => column.sortable && column.key !== 'actions' && handleSort(column.key as keyof Employee)}
                  >
                    <div className="flex items-center space-x-1">
                      <span className="hidden sm:inline">{column.label}</span>
                      <span className="sm:hidden">{column.key === 'name' ? 'Name' : column.key === 'actions' ? 'Actions' : column.label.charAt(0)}</span>
                      {column.sortable && (
                        <ArrowUpDown className="w-3 h-3 sm:w-4 sm:h-4 text-secondary-400" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-secondary-200">
              {employees.map((employee) => (
                <tr
                  key={employee.id}
                  className={`hover:bg-secondary-50 transition-colors duration-150 ${selectedEmployees.has(employee.id) ? 'bg-primary-50' : ''} ${swipeDirection ? 'animate-' + ('touch-pan-' + swipeDirection) : ''}`}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={() => handleTouchEnd(employee.id)}
                >
                  {/* Bulk Selection Checkbox */}
                  <td className="w-8 sm:w-10 min-w-8 sm:min-w-10 max-w-8 sm:max-w-10 px-1 sm:px-2 py-2 sm:py-3">
                    <button
                      onClick={() => toggleEmployeeSelection(employee.id)}
                      className="p-2 text-secondary-600 hover:text-primary-600 transition-colors duration-200 sm:p-1"
                      title={selectedEmployees.has(employee.id) ? 'Deselect' : 'Select'}
                    >
                      {selectedEmployees.has(employee.id) ? (
                        <CheckSquare className="w-5 h-5 sm:w-4 sm:h-4 text-primary-600" />
                      ) : (
                        <Square className="w-5 h-5 sm:w-4 sm:h-4" />
                      )}
                    </button>
                  </td>

                  {columns.filter(col => col.visible).map((column) => (
                    <td
                      key={column.key}
                      className="px-1 sm:px-2 py-3 sm:py-3 text-xs sm:text-sm"
                    >
                      {column.key === 'id' && (
                        <span className="text-secondary-900 font-medium">{employee.id}</span>
                      )}

                      {column.key === 'name' && (
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          <img
                            src={getRandomAvatar(employee.id)}
                            alt={`${employee.name} avatar`}
                            className="w-10 h-10 sm:w-8 sm:h-8 rounded-full object-cover shrink-0 border border-secondary-200"
                          />
                          <div className="min-w-0">
                            <span className="truncate max-w-[120px] sm:max-w-none block font-semibold text-secondary-900 text-sm sm:text-base">{employee.name}</span>
                            <span className="text-xs text-secondary-500 truncate block sm:hidden">ID: #{employee.id}</span>
                          </div>
                        </div>
                      )}

                      {column.key === 'age' && (
                        <div className="flex items-center space-x-2 text-secondary-600">
                          <Calendar className="w-4 h-4 sm:w-3 sm:h-3 text-secondary-400" />
                          <span className="text-sm sm:text-xs">{employee.age}</span>
                        </div>
                      )}

                      {column.key === 'class' && (
                        <div className="flex items-center space-x-2 text-secondary-600">
                          <Users className="w-4 h-4 sm:w-3 sm:h-3 text-secondary-400" />
                          <span className="text-sm sm:text-xs">{employee.class}</span>
                        </div>
                      )}

                      {column.key === 'subject' && (
                        <div className="flex items-center space-x-2 text-secondary-600">
                          <Award className="w-4 h-4 sm:w-3 sm:h-3 text-secondary-400" />
                          <span className="truncate max-w-[100px] sm:max-w-[120px] text-sm sm:text-xs">{employee.subject}</span>
                        </div>
                      )}

                      {column.key === 'attendance' && (
                        <div className="flex items-center space-x-2">
                          <Target className="w-4 h-4 sm:w-3 sm:h-3 text-secondary-400" />
                          <span className={`inline-flex px-2 sm:px-1.5 py-1 sm:py-0.5 text-xs font-semibold rounded-full ${getStatusColor(employee.attendance)}`}>
                            {employee.attendance}
                          </span>
                        </div>
                      )}

                      {column.key === 'actions' && (
                        <div className="flex items-center space-x-1 sm:space-x-2">
                          <button
                            onClick={() => handleAction('view', employee)}
                            className="p-2 text-primary-600 hover:text-primary-800 transition-colors duration-200 sm:p-1"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4 sm:w-3 sm:h-3" />
                          </button>
                          <button
                            onClick={() => handleAction('edit', employee)}
                            className="p-2 text-secondary-600 hover:text-secondary-800 transition-colors duration-200 sm:p-1 hidden sm:block"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4 sm:w-3 sm:h-3" />
                          </button>
                          <button
                            onClick={() => handleAction('delete', employee)}
                            className="p-2 text-red-600 hover:text-red-800 transition-colors duration-200 sm:p-1 hidden sm:block"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 sm:w-3 sm:h-3" />
                          </button>
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-secondary-200">
        <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs sm:text-sm text-secondary-700 text-center sm:text-left">
            <span className="hidden sm:inline">Showing {((currentPage - 1) * 10) + 1} to {Math.min(currentPage * 10, employees.length)} of {allEmployees.length} results</span>
            <span className="sm:hidden">{employees.length} of {allEmployees.length} employees</span>
          </div>
          <div className="flex items-center justify-center sm:justify-end space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-1.5 sm:p-2 rounded-lg border border-secondary-200 hover:bg-secondary-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
            <span className="px-2 sm:px-3 py-1 text-xs sm:text-sm text-secondary-700">
              <span className="hidden sm:inline">Page {currentPage} of {totalPages}</span>
              <span className="sm:hidden">{currentPage}/{totalPages}</span>
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 sm:p-2 rounded-lg border border-secondary-200 hover:bg-secondary-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Filter Panel */}
      <FilterPanel
        isOpen={showFilterPanel}
        onClose={() => setShowFilterPanel(false)}
        onFilter={(newFilters) => setFilters(newFilters)}
        currentFilters={filters}
        buttonRef={filterButtonRef}
      />
    </div>
  );
};

export default GridView;
