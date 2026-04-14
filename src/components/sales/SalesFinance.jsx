import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Download, Calendar, ArrowUpRight } from 'lucide-react';
import MetricCard from '../common/MetricCard';
import { mockSales } from '../../utils/mockData';

const SalesFinance = ({ darkMode, showToast }) => {
  const totalToday = mockSales
    .filter(s => s.date === '2024-01-15')
    .reduce((sum, s) => sum + s.amount, 0);
  
  const totalMonth = mockSales.reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Ventas y Finanzas
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Seguimiento de ingresos y transacciones
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Calendar size={16} className="inline mr-2" />
            Este mes
          </button>
          <button 
            onClick={() => showToast('Reporte financiero exportado', 'success')}
            className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600 transition-colors"
          >
            <Download size={16} className="inline mr-2" />
            Exportar
          </button>
        </div>
      </motion.div>

      {/* Metrics */}
      <div className="grid sm:grid-cols-3 gap-4">
        <MetricCard
          title="Ingresos Hoy"
          value={`$${totalToday.toLocaleString()}`}
          change={8.2}
          icon={DollarSign}
          color="bg-green-500"
          darkMode={darkMode}
        />
        <MetricCard
          title="Ingresos del Mes"
          value={`$${totalMonth.toLocaleString()}`}
          change={12.5}
          icon={TrendingUp}
          color="bg-blue-500"
          darkMode={darkMode}
        />
        <MetricCard
          title="Ganancia Neta"
          value={`$${(totalMonth * 0.55).toLocaleString()}`}
          change={5.3}
          icon={ArrowUpRight}
          color="bg-purple-500"
          darkMode={darkMode}
        />
      </div>

      {/* Transactions */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Últimas Transacciones
          </h2>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {mockSales.map((sale, index) => (
            <motion.div
              key={sale.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ backgroundColor: darkMode ? '#1f2937' : '#f9fafb' }}
              className="p-6 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                  <DollarSign className="text-green-600 dark:text-green-400" size={20} />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{sale.client}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{sale.items}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-green-600 dark:text-green-400">
                  +${sale.amount.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{sale.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default SalesFinance;