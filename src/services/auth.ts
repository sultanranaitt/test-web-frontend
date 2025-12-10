import type { AuthResponse, ApiError } from '../types/employee';

const API_BASE = import.meta.env.PROD 
  ? 'https://test-web-backend-production.up.railway.app' 
  : '/api';
const TOKEN_KEY = 'authToken';

export const authService = {
  // Store token in localStorage
  setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    // Also store user data for quick access
    localStorage.setItem('authTimestamp', Date.now().toString());
  },

  // Get token from localStorage
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  // Remove token (logout)
  removeToken(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('authTimestamp');
    localStorage.removeItem('userData');
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;
    
    // Check if token is too old (optional: 24 hours)
    const timestamp = localStorage.getItem('authTimestamp');
    if (timestamp) {
      const age = Date.now() - parseInt(timestamp);
      const maxAge = 24 * 60 * 60 * 1000; // 24 hours
      if (age > maxAge) {
        this.removeToken();
        return false;
      }
    }
    
    return true;
  },

  // Store user data in localStorage
  setUserData(user: any): void {
    localStorage.setItem('userData', JSON.stringify(user));
  },

  // Get user data from localStorage
  getUserData(): any | null {
    const userData = localStorage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
  },

  // Get authorization headers
  getAuthHeaders(): Record<string, string> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    return headers;
  },

  // Register admin account
  async registerAdmin(name: string, email: string, password: string): Promise<AuthResponse> {
    console.log('authService.registerAdmin called with:', { name, email, passwordLength: password.length });
    
    try {
      const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      console.log('Registration response status:', response.status, response.statusText);
      console.log('Registration response headers:', Object.fromEntries(response.headers.entries()));

      const data = await response.json();
      console.log('Registration response data:', data);

      if (!response.ok) {
        console.error('Registration failed with status:', response.status, 'and data:', data);
        throw new Error((data as ApiError).error || 'Registration failed');
      }

      console.log('Registration successful, storing token');
      // Store token and user data
      this.setToken(data.token);
      this.setUserData(data.account);
      return data as AuthResponse;
    } catch (error) {
      console.error('authService.registerAdmin error:', error);
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        console.error('Network error - unable to reach backend at:', API_BASE);
        console.error('Possible causes: Backend is down, network issues, or CORS problems');
        throw new Error('Unable to connect to the server. Please check your internet connection and try again.');
      }
      
      throw error;
    }
  },

  // Login
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error((data as ApiError).error || 'Login failed');
      }

      // Store token and user data
      this.setToken(data.token);
      this.setUserData(data.account);
      return data as AuthResponse;
    } catch (error) {
      console.error('Login error:', error);
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Unable to connect to the server. Please check your internet connection and try again.');
      }
      
      throw error;
    }
  },

  // Get current user info
  async getCurrentUser(): Promise<AuthResponse['account']> {
    try {
      const response = await fetch(`${API_BASE}/auth/me`, {
        headers: this.getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error((data as ApiError).error || 'Failed to get user info');
      }

      return data as AuthResponse['account'];
    } catch (error) {
      console.error('Get current user error:', error);
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Unable to connect to the server. Please check your internet connection.');
      }
      
      throw error;
    }
  },

  // Logout
  logout(): void {
    this.removeToken();
  },

  // Handle API errors and token expiry
  handleApiError(error: any): void {
    console.error('API Error details:', error);
    console.error('Error message:', error?.message);
    console.error('Error status:', error?.status);
    
    // Only logout on explicit 401 Unauthorized responses
    if (error?.status === 401 || error?.message?.includes('401') || error?.message?.includes('Unauthorized')) {
      console.log('Unauthorized error detected, logging out...');
      // Token expired or invalid, logout user
      this.logout();
      // Redirect to login page or trigger re-authentication
      window.location.href = '/login';
    } else {
      console.log('Non-auth error, not logging out');
    }
  },
};
