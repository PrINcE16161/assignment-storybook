import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileText, Table, Database, Sun, Moon } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const THEME_KEY = 'dashboard-theme';

export function Navigation({ setCurrentPage }: NavigationProps) {
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleNavClick = (page: string) => {
    setCurrentPage(page);
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Database className="w-8 h-8 text-blue-600" />
            <h1 className="hidden md:block text-xl font-bold text-gray-900 dark:text-gray-100">
            Dashboard
          </h1>
          <h3 className="block md:hidden text-sm font-bold text-gray-900 dark:text-gray-100">
            Dashboard
          </h3>
          </div>
          
          <div className="flex items-center space-x-1">
            {/* Dark Mode Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="ml-2 p-2 rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            <Link
              to="/form"
              onClick={() => handleNavClick('form')}
              className={`
                flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${
                  isActive('/form')
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }
              `}
            >
              <FileText className="w-4 h-4 mr-2" />
              <span>
                Add <span className="hidden md:inline">Entry</span>
              </span>
            </Link>
            
            <Link
              to="/table"
              onClick={() => handleNavClick('table')}
              className={`
                flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${
                  isActive('/table')
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }
              `}
            >
              <Table className="w-4 h-4 mr-2" />
              <span>
                View <span className="hidden md:inline">Data</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}