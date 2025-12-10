import React, { useState } from 'react';
import { Filter, X, ChevronDown, User, Calendar } from 'lucide-react';

interface FilterOptions {
  name: string;
  ageRange: string;
}

interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onFilter: (filters: FilterOptions) => void;
  currentFilters: FilterOptions;
  buttonRef?: React.RefObject<HTMLButtonElement | null>;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ isOpen, onClose, onFilter, currentFilters, buttonRef }) => {
  const [filters, setFilters] = useState<FilterOptions>(currentFilters);
  const [expandedSections, setExpandedSections] = useState<string[]>(['name', 'age']);


  const ageRanges = [
    { label: 'Under 25', value: '0-24' },
    { label: '25-35', value: '25-35' },
    { label: '36-45', value: '36-45' },
    { label: '46-55', value: '46-55' },
    { label: 'Over 55', value: '56-100' }
  ];

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const handleFilterChange = (field: keyof FilterOptions, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const applyFilters = () => {
    onFilter(filters);
    onClose();
  };

  const clearFilters = () => {
    const emptyFilters: FilterOptions = {
      name: '',
      ageRange: ''
    };
    setFilters(emptyFilters);
    onFilter(emptyFilters);
    onClose();
  };


  const hasActiveFilters = Object.values(filters).some(value =>
    typeof value === 'string' ? value !== '' : value.length > 0
  );

  if (!isOpen) return null;

  // Get button position for dropdown placement
  const buttonRect = buttonRef?.current?.getBoundingClientRect();
  const dropdownStyle = buttonRect ? {
    position: 'absolute' as const,
    top: buttonRect.bottom + window.scrollY + -88,
    right: window.innerWidth - buttonRect.right-160,
    width: 360,
    zIndex: 50
  } : {};

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-transparent animate-fade-in"
        onClick={onClose}
      />

      {/* Dropdown Panel */}
      <div
        className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-scale-in origin-top-right"
        style={dropdownStyle}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600 px-5 py-4 relative overflow-hidden">
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-linear-to-r from-blue-400/20 to-purple-400/20 animate-pulse"></div>
          <div className="relative flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
                <Filter className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Filters</h2>
                <p className="text-xs text-white/80">Customize your view</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-lg transition-all duration-300 transform hover:scale-110"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Enhanced Filter Content */}
        <div className="p-5 space-y-5 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-200 scrollbar-track-transparent">
          {/* Name Filter */}
          <div className="group">
            <div className="flex items-center justify-between p-3 bg-linear-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-100 hover:border-purple-300 transition-all duration-300">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-linear-to-r from-purple-500 to-indigo-500 rounded-lg text-white">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-gray-900">Name</span>
                  <p className="text-xs text-gray-600">Filter by name</p>
                </div>
              </div>
              <button
                onClick={() => toggleSection('name')}
                className="p-1.5 text-purple-600 hover:bg-purple-100 rounded-lg transition-all duration-300"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${expandedSections.includes('name') ? 'rotate-180' : ''
                    }`}
                />
              </button>
            </div>

            {expandedSections.includes('name') && (
              <div className="mt-3 p-3 bg-white rounded-xl border border-gray-100 animate-slide-down">
                <input
                  type="text"
                  placeholder="Enter name..."
                  value={filters.name}
                  onChange={(e) => handleFilterChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all duration-200"
                />
              </div>
            )}
          </div>

          {/* Age Range Filter */}
          <div className="group">
            <div className="flex items-center justify-between p-3 bg-linear-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100 hover:border-green-300 transition-all duration-300">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-linear-to-r from-green-500 to-emerald-500 rounded-lg text-white">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-gray-900">Age Range</span>
                  <p className="text-xs text-gray-600">Filter by age</p>
                </div>
              </div>
              <button
                onClick={() => toggleSection('age')}
                className="p-1.5 text-green-600 hover:bg-green-100 rounded-lg transition-all duration-300"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${expandedSections.includes('age') ? 'rotate-180' : ''
                    }`}
                />
              </button>
            </div>

            {expandedSections.includes('age') && (
              <div className="mt-3 p-3 bg-white rounded-xl border border-gray-100 animate-slide-down space-y-2">
                {ageRanges.map(range => (
                  <label key={range.value} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 cursor-pointer transition-colors duration-200">
                    <input
                      type="radio"
                      name="ageRange"
                      value={range.value}
                      checked={filters.ageRange === range.value}
                      onChange={(e) => handleFilterChange('ageRange', e.target.value)}
                      className="w-4 h-4 text-green-600 focus:ring-green-500 focus:ring-2"
                    />
                    <span className="text-sm font-medium text-gray-700">{range.label}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Actions */}
        <div className="flex items-center justify-between p-5 border-t border-gray-100 bg-linear-to-r from-gray-50 to-white">
          <button
            onClick={clearFilters}
            disabled={!hasActiveFilters}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Clear All
          </button>
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Cancel
            </button>
            <button
              onClick={applyFilters}
              className="px-4 py-2 text-sm font-medium bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;
