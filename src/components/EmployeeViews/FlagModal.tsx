import React, { useState } from 'react';
import type { Employee } from '../../types/employee';
import { X, Flag, AlertTriangle, MessageSquare } from 'lucide-react';

interface FlagModalProps {
  employee: Employee | null;
  isOpen: boolean;
  onClose: () => void;
  onFlag: (employee: Employee, reason: string, notes: string) => void;
}

const FlagModal: React.FC<FlagModalProps> = ({ employee, isOpen, onClose, onFlag }) => {
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const flagReasons = [
    'Performance Issues',
    'Policy Violation',
    'Attendance Problems', 
    'Conduct Concerns',
    'Documentation Required',
    'Other'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!employee || !reason) return;

    setIsLoading(true);
    try {
      await onFlag(employee, reason, notes);
      onClose();
      // Reset form
      setReason('');
      setNotes('');
    } catch (error) {
      console.error('Error flagging employee:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen || !employee) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div 
          className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-linear-to-r from-amber-500 to-orange-600 px-6 py-4 border-b border-amber-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Flag className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-white">Flag Employee</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Employee Info */}
            <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <div>
                  <p className="font-semibold text-secondary-900">{employee.name}</p>
                  <p className="text-sm text-secondary-600">{employee.position} • {employee.department}</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Flag Reason */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Flag Reason <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {flagReasons.map((flagReason) => (
                    <label
                      key={flagReason}
                      className="flex items-center space-x-3 p-3 border border-secondary-200 rounded-lg cursor-pointer hover:bg-secondary-50 transition-colors duration-200"
                    >
                      <input
                        type="radio"
                        name="reason"
                        value={flagReason}
                        checked={reason === flagReason}
                        onChange={(e) => setReason(e.target.value)}
                        className="w-4 h-4 text-amber-600 focus:ring-amber-500"
                      />
                      <span className="text-sm font-medium text-secondary-700">{flagReason}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Additional Notes
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-secondary-400" />
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Provide additional details about this flag..."
                    rows={4}
                    className="w-full pl-9 pr-3 py-2 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 resize-none"
                  />
                </div>
                <p className="text-xs text-secondary-500 mt-1">
                  This information will be reviewed by HR management.
                </p>
              </div>

              {/* Warning Message */}
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-red-700">
                    Flagging an employee creates a permanent record and will trigger a review process. Please ensure this action is appropriate and necessary.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-secondary-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-secondary-700 bg-secondary-100 hover:bg-secondary-200 rounded-lg transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!reason || isLoading}
                  className="flex items-center space-x-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Flag className="w-4 h-4" />
                  <span>{isLoading ? 'Flagging...' : 'Flag Employee'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlagModal;
