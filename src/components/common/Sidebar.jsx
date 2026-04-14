// src/components/common/Sidebar.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, Users, Package, DollarSign, 
  Thermometer, Heart, Bird, Settings, HelpCircle 
} from 'lucide-react';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'birds', label: 'Gestión de Aves', icon: Bird },
  { id: 'environment', label: 'Monitoreo', icon: Thermometer },
  { id: 'health', label: 'Salud', icon: Heart },
  { id: 'inventory', label: 'Inventario', icon: Package },
  { id: 'sales', label: 'Ventas', icon: DollarSign },
  { id: 'users', label: 'Usuarios', icon: Users },
];

const Sidebar = ({ activeTab, setActiveTab, mobileMenuOpen, setMobileMenuOpen }) => {
  return (
    <>
      {/* Overlay para móvil */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - FIJO en escritorio */}
      <aside className={`
        fixed lg:sticky lg:top-16
        left-0 z-30 w-64 
        bg-white dark:bg-gray-800 
        border-r border-gray-200 dark:border-gray-700
        transform transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        top-16 lg:top-16
        h-[calc(100vh-4rem)]
        overflow-y-auto
      `}>
        <div className="flex flex-col h-full">
          <nav className="flex-1 p-4 space-y-1">
            {menuItems.map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id
                    ? 'bg-green-500 text-white shadow-md shadow-green-500/20'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
                {activeTab === item.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute right-4 w-1.5 h-1.5 bg-white rounded-full"
                  />
                )}
              </motion.button>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <Settings size={20} />
              <span className="font-medium">Configuración</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <HelpCircle size={20} />
              <span className="font-medium">Ayuda</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;