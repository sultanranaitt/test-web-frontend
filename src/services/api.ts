import type { Employee, ApiResponse, SingleEmployeeResponse, ApiError } from '../types/employee';
import { authService } from './auth';

const API_BASE_URL = import.meta.env.PROD 
  ? 'https://test-web-backend-production.up.railway.app' 
  : '/api';

export const employeeService = {
  async getEmployees(): Promise<ApiResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/get-employees`, {
        headers: authService.getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error((data as ApiError).error || 'Failed to fetch employees');
      }

      return data as ApiResponse;
    } catch (error) {
      console.error('Error fetching employees:', error);
      authService.handleApiError(error);
      throw error;
    }
  },

  async getEmployeeById(id: string): Promise<Employee | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/employee/${id}`, {
        headers: authService.getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error((data as ApiError).error || 'Failed to fetch employee');
      }

      return (data as SingleEmployeeResponse).employee;
    } catch (error) {
      console.error('Error fetching employee:', error);
      authService.handleApiError(error);
      return null;
    }
  },

  async deleteEmployee(id: string): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/delete-employee/${id}`, {
        method: 'DELETE',
        headers: authService.getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error((data as ApiError).error || 'Failed to delete employee');
      }

      return true;
    } catch (error) {
      console.error('Error deleting employee:', error);
      authService.handleApiError(error);
      return false;
    }
  },

  async updateEmployee(id: string, updates: Partial<Omit<Employee, 'id' | 'createdAt'>>): Promise<Employee | null> {
    try {
      console.log('Updating employee:', { id, updates });
      console.log('Auth headers:', authService.getAuthHeaders());
      
      const response = await fetch(`${API_BASE_URL}/update-employee`, {
        method: 'PUT',
        headers: authService.getAuthHeaders(),
        body: JSON.stringify({ id, ...updates }),
      });

      console.log('Response status:', response.status, response.statusText);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      const data = await response.json();
      console.log('Update employee response:', data);

      if (!response.ok) {
        console.error('Update failed with status:', response.status, 'and data:', data);
        // Create error with status information
        const error = new Error((data as ApiError).error || 'Failed to update employee');
        (error as any).status = response.status;
        (error as any).response = data;
        throw error;
      }

      // Backend returns employee in "employee" field
      return data.employee as Employee;
    } catch (error) {
      console.error('Error updating employee:', error);
      // Don't call handleApiError here for now to see the raw error
      // authService.handleApiError(error);
      throw error;
    }
  },

  async createEmployee(employee: Omit<Employee, 'id' | 'createdAt'> & { email: string; password: string }): Promise<Employee> {
    try {
      const response = await fetch(`${API_BASE_URL}/register-employee`, {
        method: 'POST',
        headers: authService.getAuthHeaders(),
        body: JSON.stringify(employee),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error((data as ApiError).error || 'Failed to create employee');
      }

      return data.employee as Employee;
    } catch (error) {
      console.error('Error creating employee:', error);
      authService.handleApiError(error);
      throw error;
    }
  }
};
