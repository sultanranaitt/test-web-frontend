import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, Settings, Bell, Search, ChevronDown, Home, HelpCircle, LogOut, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface MenuItem {
    label: string;
    href?: string;
    submenu?: { label: string; href: string }[];
}

interface HeaderProps {
    menuItems: MenuItem[];
}

const Header: React.FC<HeaderProps> = ({ menuItems }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
    const toggleSubmenu = (label: string) => {
        setOpenSubmenu(openSubmenu === label ? null : label);
    };

    const handleLogout = () => {
        logout();
        navigate('/signin');
        setIsMobileMenuOpen(false);
    };

    const getIcon = (label: string) => {
        switch (label) {
            case 'Home':
            case 'Dashboard':
                return <Home className="w-4 h-4 text-primary-600" />;
            case 'Employees':
                return <Users className="w-4 h-4 text-primary-600" />;
            case 'Settings':
                return <Settings className="w-4 h-4 text-primary-600" />;
            case 'Help':
                return <HelpCircle className="w-4 h-4 text-primary-600" />;
            default:
                return <Home className="w-4 h-4 text-primary-600" />;
        }
    };

    return (
        <header className="relative z-40 bg-white/10 backdrop-blur-md border-b border-white/20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-18">
                    {/* Logo */}
                    <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 backdrop-blur-md border border-white/30 rounded-lg flex items-center justify-center shadow-lg">
                            <Users className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                        </div>
                        <div className="hidden xs:block">
                            <h1 className="text-lg sm:text-xl font-bold text-white">EmployeeHub</h1>
                            <p className="text-xs text-white/80 hidden sm:block">Management System</p>
                        </div>
                    </div>

                    {/* Search Bar - Hidden on mobile and tablet, visible on large screens */}
                    <div className="hidden xl:flex flex-1 max-w-xs lg:max-w-md mx-4 lg:mx-8">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-white/60" />
                            <input
                                type="text"
                                placeholder="Search employees..."
                                className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 backdrop-blur-sm transition-all duration-200 text-sm sm:text-base placeholder-white/50 text-white"
                            />
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center space-x-2 sm:space-x-4">
                        {/* Desktop Horizontal Menu */}
                        <nav className="hidden xl:block">
                            <ul className="flex space-x-1">
                                {menuItems.map((item, index) => (
                                    <li key={index} className="relative group">
                                        {item.submenu ? (
                                            <div>
                                                <button
                                                    className="flex items-center space-x-1 px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 text-white/90 hover:text-white hover:bg-white/20 rounded-lg transition-all duration-200 font-medium text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-white/50"
                                                    aria-expanded={openSubmenu === item.label}
                                                    aria-haspopup="true"
                                                >
                                                    <span className="truncate">{item.label}</span>
                                                    <ChevronDown
                                                        className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-200 shrink-0 ${openSubmenu === item.label ? 'rotate-180' : ''
                                                            }`}
                                                        aria-hidden="true"
                                                    />
                                                </button>

                                                {/* Dropdown Submenu */}
                                                <div
                                                    className="absolute top-full left-0 mt-1 w-48 sm:w-56 bg-linear-to-br from-purple-600/95 via-blue-600/95 to-cyan-600/95 backdrop-blur-md border border-white/20 rounded-lg shadow-lg z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200"
                                                    role="menu"
                                                >
                                                    {item.submenu.map((subItem, subIndex) => (
                                                        <Link
                                                            key={subIndex}
                                                            to={subItem.href}
                                                            className="block px-3 sm:px-4 py-2 sm:py-3 text-white/90 hover:text-white hover:bg-white/20 transition-colors duration-200 text-sm sm:text-base first:rounded-t-lg last:rounded-b-lg focus:outline-none focus:bg-white/20"
                                                            role="menuitem"
                                                        >
                                                            {subItem.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        ) : (
                                            item.href ? (
                                                <Link
                                                    to={item.href}
                                                    className="block px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 text-white/90 hover:text-white hover:bg-white/20 rounded-lg transition-all duration-200 font-medium text-sm sm:text-base truncate focus:outline-none focus:ring-2 focus:ring-white/50"
                                                >
                                                    {item.label}
                                                </Link>
                                            ) : (
                                                <span className="block px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 text-white/70 rounded-lg transition-all duration-200 font-medium text-sm sm:text-base truncate cursor-not-allowed">
                                                    {item.label}
                                                </span>
                                            )
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        {/* Mobile Hamburger Menu */}
                        <div className="xl:hidden">
                            <button
                                onClick={toggleMobileMenu}
                                className="relative p-2 rounded-xl bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600 hover:opacity-90 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
                                aria-label="Toggle menu"
                                aria-expanded={isMobileMenuOpen}
                            >
                                <div className="w-6 h-5 flex flex-col justify-center items-center">
                                    <span className={`block w-5 h-0.5 bg-white transform transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                                    <span className={`block w-5 h-0.5 bg-white mt-1 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                                    <span className={`block w-5 h-0.5 bg-white mt-1 transform transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
                                </div>
                            </button>

                            {/* Mobile Menu Dropdown */}
                            {isMobileMenuOpen && (
                                <div className="absolute top-full left-0 right-0 bg-linear-to-br from-purple-600/90 via-blue-600/90 to-cyan-600/90 backdrop-blur-md border-b border-white/30 shadow-lg z-50 animate-slide-down">
                                    {/* Menu Items */}
                                    <nav className="py-3 px-2" role="navigation">
                                        {menuItems.map((item, index) => (
                                            <div key={index} className="mb-1">
                                                {item.submenu ? (
                                                    <div>
                                                        <button
                                                            onClick={() => toggleSubmenu(item.label)}
                                                            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-white/25 transition-all duration-200 focus:outline-none focus:bg-white/25 group"
                                                            aria-expanded={openSubmenu === item.label}
                                                            aria-controls={`submenu-${item.label}`}
                                                        >
                                                            <div className="flex items-center space-x-3">
                                                                <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors duration-200">
                                                                    {getIcon(item.label)}
                                                                </div>
                                                                <span className="text-white font-semibold text-sm">{item.label}</span>
                                                            </div>
                                                            <ChevronDown
                                                                className={`w-3.5 h-3.5 text-primary-600 transition-transform duration-300 ${openSubmenu === item.label ? 'rotate-180' : ''}`}
                                                                aria-hidden="true"
                                                            />
                                                        </button>

                                                        {/* Submenu */}
                                                        {openSubmenu === item.label && (
                                                            <div
                                                                id={`submenu-${item.label}`}
                                                                className="ml-4 mt-1 space-y-1 animate-slide-down"
                                                                role="menu"
                                                            >
                                                                {item.submenu.map((subItem, subIndex) => (
                                                                    <Link
                                                                        key={subIndex}
                                                                        to={subItem.href}
                                                                        className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-white/25 transition-all duration-200 text-white/90 hover:text-white focus:outline-none focus:bg-white/25"
                                                                        onClick={toggleMobileMenu}
                                                                        role="menuitem"
                                                                    >
                                                                        <div className="w-5 h-5 rounded-md bg-gray-100 flex items-center justify-center">
                                                                            <Users className="w-2.5 h-2.5 text-gray-600" />
                                                                        </div>
                                                                        <span className="text-xs font-medium">{subItem.label}</span>
                                                                    </Link>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : (
                                                    item.href ? (
                                                        <Link
                                                            to={item.href}
                                                            className="flex items-center space-x-3 px-3 py-2.5 rounded-lg hover:bg-white/20 transition-all duration-200 group"
                                                            onClick={toggleMobileMenu}
                                                        >
                                                            <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors duration-200">
                                                                {getIcon(item.label)}
                                                            </div>
                                                            <span className="text-white font-semibold text-sm group-hover:text-white transition-colors duration-200">{item.label}</span>
                                                        </Link>
                                                    ) : (
                                                        <div className="flex items-center space-x-3 px-3 py-2.5 rounded-lg opacity-50 cursor-not-allowed">
                                                            <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
                                                                {getIcon(item.label)}
                                                            </div>
                                                            <span className="text-white/70 font-semibold text-sm">{item.label}</span>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        ))}

                                        {/* Additional Options */}
                                        <div className="border-t border-gray-200 mt-3 pt-3">
                                            {isAuthenticated ? (
                                                <>
                                                    <div className="flex items-center space-x-2 px-3 py-2.5 rounded-lg bg-white/20 mb-2">
                                                        <User className="w-3.5 h-3.5 text-white" />
                                                        <span className="text-white font-semibold text-sm">{user?.name}</span>
                                                    </div>
                                                    <button
                                                        onClick={handleLogout}
                                                        className="flex items-center space-x-2 px-3 py-2.5 rounded-lg hover:bg-red-500/20 transition-all duration-200 group w-full"
                                                    >
                                                        <div className="w-7 h-7 rounded-lg bg-red-500/20 flex items-center justify-center group-hover:bg-red-500/30 transition-colors duration-200">
                                                            <LogOut className="w-3.5 h-3.5 text-red-400" />
                                                        </div>
                                                        <span className="text-red-400 font-semibold text-sm">Logout</span>
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <Link
                                                        to="/signin"
                                                        className="flex items-center space-x-2 px-3 py-2.5 rounded-lg hover:bg-white/20 transition-all duration-200 group w-full"
                                                        onClick={toggleMobileMenu}
                                                    >
                                                        <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors duration-200">
                                                            <User className="w-3.5 h-3.5 text-white" />
                                                        </div>
                                                        <span className="text-white font-semibold text-sm group-hover:text-white transition-colors duration-200">Sign In</span>
                                                    </Link>
                                                    <Link
                                                        to="/signup"
                                                        className="flex items-center space-x-2 px-3 py-2.5 rounded-lg hover:bg-white/20 transition-all duration-200 group w-full"
                                                        onClick={toggleMobileMenu}
                                                    >
                                                        <div className="w-7 h-7 rounded-lg bg-white/30 flex items-center justify-center">
                                                            <User className="w-3.5 h-3.5 text-white" />
                                                        </div>
                                                        <span className="text-white font-semibold text-sm">Sign Up</span>
                                                    </Link>
                                                </>
                                            )}
                                            <button className="flex items-center space-x-2 px-3 py-2.5 rounded-lg hover:bg-white/20 transition-all duration-200 group w-full">
                                                <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors duration-200">
                                                    <Bell className="w-3.5 h-3.5 text-white" />
                                                </div>
                                                <span className="text-white font-semibold text-sm">Notifications</span>
                                                <span className="ml-auto w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                                            </button>
                                            <button className="flex items-center space-x-2 px-3 py-2.5 rounded-lg hover:bg-white/20 transition-all duration-200 group w-full">
                                                <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors duration-200">
                                                    <Settings className="w-3.5 h-3.5 text-white" />
                                                </div>
                                                <span className="text-white font-semibold text-sm">Settings</span>
                                            </button>
                                        </div>
                                    </nav>
                                </div>
                            )}
                        </div>

                        {/* Action Icons - Hidden on mobile and tablet, shown on large desktop */}
                        <div className="hidden xl:flex items-center space-x-1 sm:space-x-2">
                            {isAuthenticated ? (
                                <>
                                    <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-white/20">
                                        <User className="w-4 h-4 text-white" />
                                        <span className="text-sm font-medium text-white">{user?.name}</span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="p-1.5 sm:p-2 rounded-lg hover:bg-red-500/20 transition-colors duration-200"
                                        title="Logout"
                                    >
                                        <LogOut className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/signin"
                                        className="px-3 sm:px-4 py-1.5 sm:py-2 text-white/90 hover:text-white hover:bg-white/20 rounded-lg transition-all duration-200 font-medium text-sm sm:text-base"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        to="/signup"
                                        className="px-3 sm:px-4 py-1.5 sm:py-2 text-white bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200 font-medium text-sm sm:text-base"
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            )}
                            <button className="p-1.5 sm:p-2 rounded-lg hover:bg-white/20 transition-colors duration-200 relative">
                                <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                                <span className="absolute top-0.5 sm:top-1 right-0.5 sm:right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>
                            <button className="p-1.5 sm:p-2 rounded-lg hover:bg-white/20 transition-colors duration-200">
                                <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
