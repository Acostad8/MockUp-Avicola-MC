import React from 'react';
import { motion } from 'framer-motion';
import { MoreVertical, Edit2, Trash2, Eye } from 'lucide-react';

const BirdsTable = ({ birds, darkMode, compact = false }) => {
  const [hoveredRow, setHoveredRow] = React.useState(null);
  const [openMenu, setOpenMenu] = React.useState(null);

  const getHealthColor = (health) => {
    switch(health) {
      case 'Sana': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Enferma': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
    }
  };

  const columns = compact 
    ? ['Tipo', 'Cantidad', 'Salud']
    : ['Tipo', 'Edad', 'Cantidad', 'Salud', 'Estado', ''];

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            {columns.map((col, i) => (
              <th key={i} className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {birds.map((bird) => (
            <motion.tr
              key={bird.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ 
                backgroundColor: darkMode ? '#1f2937' : '#f9fafb',
                transition: { duration: 0.2 }
              }}
              onMouseEnter={() => setHoveredRow(bird.id)}
              onMouseLeave={() => {
                setHoveredRow(null);
                setOpenMenu(null);
              }}
              className="border-b border-gray-100 dark:border-gray-800 relative"
            >
              <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-900 dark:text-white">{bird.type}</span>
                </div>
              </td>
              {!compact && <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{bird.age}</td>}
              <td className="py-4 px-4 text-gray-900 dark:text-white font-medium">{bird.quantity}</td>
              <td className="py-4 px-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getHealthColor(bird.health)}`}>
                  {bird.health}
                </span>
              </td>
              {!compact && (
                <>
                  <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{bird.status}</td>
                  <td className="py-4 px-4">
                    <div className="relative">
                      <button 
                        onClick={() => setOpenMenu(openMenu === bird.id ? null : bird.id)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        <MoreVertical size={16} />
                      </button>
                      
                      {openMenu === bird.id && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10"
                        >
                          <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                            <Eye size={14} />
                            Ver detalles
                          </button>
                          <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                            <Edit2 size={14} />
                            Editar
                          </button>
                          <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
                            <Trash2 size={14} />
                            Eliminar
                          </button>
                        </motion.div>
                      )}
                    </div>
                  </td>
                </>
              )}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BirdsTable;