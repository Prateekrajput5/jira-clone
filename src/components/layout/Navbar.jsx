import { Search, Bell, Moon, Sun, Menu } from 'lucide-react';
import { useUIStore } from '../../store';
import { useState } from 'react';

const Navbar = () => {
  const { isDarkMode, toggleDarkMode, toggleSidebar } = useUIStore();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <nav className="sticky top-0 z-20 bg-white dark:bg-dark-800 border-b border-dark-200 dark:border-dark-700">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={toggleSidebar}
            className="md:hidden p-2 hover:bg-dark-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
          >
            <Menu size={20} className="text-dark-900 dark:text-dark-50" />
          </button>
          
          {/* Search */}
          <div className="hidden sm:flex items-center gap-2 flex-1 max-w-md">
            <Search size={18} className="text-dark-400 dark:text-dark-500" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-dark-900 dark:text-dark-50 placeholder-dark-400 dark:placeholder-dark-500"
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 hover:bg-dark-100 dark:hover:bg-dark-700 rounded-lg transition-colors">
            <Bell size={20} className="text-dark-900 dark:text-dark-50" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 hover:bg-dark-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
          >
            {isDarkMode ? (
              <Sun size={20} className="text-yellow-500" />
            ) : (
              <Moon size={20} className="text-dark-900" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
