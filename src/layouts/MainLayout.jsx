// src/layouts/MainLayout.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import Loader from '../components/common/Loader';
import Toast from '../components/common/Toast';
import Dashboard from '../components/dashboard/Dashboard';
import BirdsManagement from '../components/birds/BirdsManagement';
import EnvironmentalMonitor from '../components/environment/EnvironmentalMonitor';
import HealthControl from '../components/health/HealthControl';
import InventoryList from '../components/inventory/InventoryList';
import SalesFinance from '../components/sales/SalesFinance';
import UsersManagement from '../components/users/UsersManagement';
import { useDarkMode } from '../hooks/useDarkMode';
import { useToast } from '../hooks/useToast';

const MainLayout = () => {
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { toast, showToast, hideToast } = useToast();

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  const renderContent = () => {
    const props = { darkMode, showToast };
    
    switch(activeTab) {
      case 'dashboard':
        return <Dashboard {...props} />;
      case 'birds':
        return <BirdsManagement {...props} />;
      case 'environment':
        return <EnvironmentalMonitor {...props} />;
      case 'health':
        return <HealthControl {...props} />;
      case 'inventory':
        return <InventoryList {...props} />;
      case 'sales':
        return <SalesFinance {...props} />;
      case 'users':
        return <UsersManagement {...props} />;
      default:
        return <Dashboard {...props} />;
    }
  };

  return (
    <>
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      <div className={darkMode ? 'dark' : ''}>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <Header 
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
          />
          
          <div className="flex">
            <Sidebar 
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              mobileMenuOpen={mobileMenuOpen}
              setMobileMenuOpen={setMobileMenuOpen}
            />

            {/* CONTENIDO PRINCIPAL - CORREGIDO */}
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {renderContent()}
              </motion.div>
            </main>
          </div>
        </div>

        <AnimatePresence>
          {toast && (
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={hideToast}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default MainLayout;