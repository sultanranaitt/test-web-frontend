export interface Employee {
  id: string;
  name: string;
  age: number;
  class: string;
  subject: string;
  attendance: string;
  position?: string;
  department?: string;
  createdAt: string;
}

export interface ApiResponse {
  message: string;
  employees: Employee[];
}

export interface SingleEmployeeResponse {
  message: string;
  employee: Employee;
}

export interface AuthResponse {
  message: string;
  token: string;
  account: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export interface ApiError {
  error: string;
  details?: string;
}
