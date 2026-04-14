import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Plus, Download } from 'lucide-react';
import BirdsTable from './BirdsTable';
import { mockBirds } from '../../utils/mockData';

const BirdsManagement = ({ darkMode, showToast }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredBirds, setFilteredBirds] = useState(mockBirds);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = mockBirds.filter(bird => 
      bird.type.toLowerCase().includes(term) ||
      bird.health.toLowerCase().includes(term) ||
      bird.status.toLowerCase().includes(term)
    );
    setFilteredBirds(filtered);
  };

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Gestión de Aves
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Administra todos los lotes de aves
          </p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => showToast('Nuevo lote de aves registrado', 'success')}
            className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600 transition-colors flex items-center gap-2"
          >
            <Plus size={16} />
            Agregar Lote
          </button>
          <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Download size={16} className="inline mr-2" />
            Exportar
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar por tipo, salud o estado..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white placeholder-gray-400"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-sm bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-xl transition-colors">
              <Filter size={16} />
              Filtros
            </button>
          </div>
        </div>
        
        <BirdsTable birds={filteredBirds} darkMode={darkMode} />
      </motion.div>
    </div>
  );
};

export default BirdsManagement;