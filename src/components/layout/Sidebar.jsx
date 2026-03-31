import {  Menu, Home, Layout as LayoutIcon, Settings, LogOut, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUIStore, useAuthStore } from '../../store';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const { user, logout } = useAuthStore();

  const menuItems = [
    { icon: Home, label: 'Dashboard', href: '/dashboard', id: 'dashboard' },
    { icon: LayoutIcon, label: 'Board', href: '/board', id: 'board' },
    { icon: Settings, label: 'Settings', href: '/settings', id: 'settings' },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-40 md:hidden p-2 hover:bg-dark-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
      >
        <Menu size={24} className="text-dark-900 dark:text-dark-50" />
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-0 h-screen w-64 bg-white dark:bg-dark-900 border-r border-dark-200 dark:border-dark-700 flex flex-col z-30 md:relative md:translate-x-0"
      >
        {/* Logo */}
        <div className="p-6 border-b border-dark-200 dark:border-dark-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-lg">
              J
            </div>
            <div>
              <h1 className="font-bold text-xl text-dark-900 dark:text-dark-50">Jira</h1>
              <p className="text-xs text-dark-500">Clone</p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                to={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors text-dark-900 dark:text-dark-50 font-medium"
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-dark-200 dark:border-dark-700">
          <div className="flex items-center justify-between bg-dark-50 dark:bg-dark-800 rounded-lg p-3 mb-3">
            <div className="flex items-center gap-3 flex-1">
              <span className="text-2xl">{user?.avatar}</span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-dark-900 dark:text-dark-50 truncate">{user?.name}</p>
                <p className="text-xs text-dark-500 truncate">{user?.email}</p>
              </div>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors font-medium text-sm"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
};

export default Sidebar;
