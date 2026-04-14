import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, AlertTriangle, Plus, Search, Filter } from 'lucide-react';
import { mockInventory } from '../../utils/mockData';

const InventoryList = ({ darkMode, showToast }) => {
  const [inventory] = useState(mockInventory);
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusColor = (status) => {
    switch(status) {
      case 'good': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'low': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'critical': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return '';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'good': return 'Stock OK';
      case 'low': return 'Stock Bajo';
      case 'critical': return 'Crítico';
      default: return status;
    }
  };

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const criticalItems = inventory.filter(item => item.status === 'critical' || item.status === 'low');

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Inventario
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Gestión de alimentos, medicamentos e insumos
          </p>
        </div>
        <button 
          onClick={() => showToast('Nuevo insumo agregado al inventario', 'success')}
          className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600 transition-colors flex items-center gap-2"
        >
          <Plus size={16} />
          Agregar Insumo
        </button>
      </motion.div>

      {/* Critical Alerts */}
      {criticalItems.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4"
        >
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-red-500" />
            <div>
              <p className="font-medium text-red-800 dark:text-red-300">
                Alerta de Inventario
              </p>
              <p className="text-sm text-red-700 dark:text-red-400">
                {criticalItems.length} productos requieren atención inmediata
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Search Bar */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar insumos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white placeholder-gray-400"
          />
        </div>
        <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
          <Filter size={16} />
          Filtros
        </button>
      </div>

      {/* Inventory Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredInventory.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                <Package className="text-green-600 dark:text-green-400" size={24} />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                {getStatusText(item.status)}
              </span>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              {item.name}
            </h3>
            
            <div className="space-y-2 mt-4">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400 text-sm">Stock actual:</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {item.stock} {item.unit}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400 text-sm">Stock mínimo:</span>
                <span className="text-gray-600 dark:text-gray-300">
                  {item.minStock} {item.unit}
                </span>
              </div>
            </div>

            <div className="mt-4">
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.stock / (item.minStock * 2)) * 100}%` }}
                  className={`h-full ${
                    item.status === 'good' ? 'bg-green-500' :
                    item.status === 'low' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}
                />
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="flex-1 px-3 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                Actualizar
              </button>
              <button className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                Historial
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default InventoryList;