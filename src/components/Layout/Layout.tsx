import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Navigation/Header';
import Footer from '../Navigation/Footer';
import type { Employee } from '../../types/employee';

interface MenuItem {
  label: string;
  href?: string;
  submenu?: { label: string; href: string }[];
}

const Layout: React.FC = () => {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showDetailView, setShowDetailView] = useState(false);

  const menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      href: '/',
    },
    {
      label: 'Employees',
      href: '/employees',
      submenu: [
        { label: 'All Employees', href: '/employees' },
        { label: 'Grid View', href: '/employees?view=grid' },
        { label: 'Tile View', href: '/employees?view=tiles' },
        { label: 'Add New', href: '/employees/add' },
      ],
    },
    {
      label: 'Teams',
      href: '/teams',
      submenu: [
        { label: 'Engineering', href: '/teams/engineering' },
        { label: 'Product', href: '/teams/product' },
        { label: 'Design', href: '/teams/design' },
        { label: 'Marketing', href: '/teams/marketing' },
      ],
    },
    {
      label: 'Analytics',
      href: '/analytics',
      submenu: [
        { label: 'Performance', href: '/analytics/performance' },
        { label: 'Attendance', href: '/analytics/attendance' },
        { label: 'Payroll', href: '/analytics/payroll' },
      ],
    },
    {
      label: 'Admin',
      href: '/admin',
      submenu: [
        { label: 'User Management', href: '/admin/users' },
        { label: 'Permissions', href: '/admin/permissions' },
        { label: 'System Settings', href: '/admin/settings' },
      ],
    },
  ];

  const handleEmployeeSelect = (employee: Employee) => {
    setSelectedEmployee(employee);
    setShowDetailView(true);
  };

  // const handleCloseDetailView = () => {
  //   setShowDetailView(false);
  //   setSelectedEmployee(null);
  // };

  return (
    <div className="min-h-screen flex flex-col">
      <Header menuItems={menuItems} />
      
      {/* Main Content */}
      <main className="grow container mx-auto px-4 py-8">
        <Outlet context={{ handleEmployeeSelect }} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Detail View Modal */}
      {showDetailView && selectedEmployee && (
        <div className="fixed inset-0 z-50">
          {/* This will be handled by the EmployeeDetailPage component */}
        </div>
      )}
    </div>
  );
};

export default Layout;
