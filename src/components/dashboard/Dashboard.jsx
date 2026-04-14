import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Download, TrendingUp } from 'lucide-react';
import MetricsGrid from './MetricsGrid';
import ProductionChart from './ProductionChart';
import { mockBirds, mockMetrics } from '../../utils/mockData';
import BirdsTable from '../birds/BirdsTable';

const Dashboard = ({ darkMode, showToast }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            ¡Buenos días, Admin!
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Aquí está el resumen de tu granja para hoy
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Calendar size={16} className="inline mr-2" />
            Últimos 7 días
          </button>
          <button 
            onClick={() => showToast('Reporte exportado correctamente', 'success')}
            className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600 transition-colors"
          >
            <Download size={16} className="inline mr-2" />
            Exportar
          </button>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <MetricsGrid darkMode={darkMode} />

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Producción Semanal
            </h2>
            <div className="flex items-center gap-1 text-green-500">
              <TrendingUp size={16} />
              <span className="text-sm">+8.2%</span>
            </div>
          </div>
          <ProductionChart darkMode={darkMode} />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
            Aves por Lote
          </h2>
          <BirdsTable birds={mockBirds} darkMode={darkMode} compact />
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;