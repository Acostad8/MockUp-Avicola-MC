import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Calendar, AlertCircle, CheckCircle, Clock } from 'lucide-react';

const HealthControl = ({ darkMode, showToast }) => {
  const [treatments] = useState([
    { id: 1, name: 'Antibiótico - Lote A', startDate: '2024-01-10', endDate: '2024-01-17', status: 'active' },
    { id: 2, name: 'Vitaminas - Lote B', startDate: '2024-01-12', endDate: '2024-01-19', status: 'active' },
    { id: 3, name: 'Desparasitante - Lote C', startDate: '2024-01-08', endDate: '2024-01-15', status: 'completed' },
    { id: 4, name: 'Vacuna - Nuevos', startDate: '2024-01-16', endDate: '2024-01-16', status: 'pending' },
  ]);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'active': return <Clock className="text-green-500" size={16} />;
      case 'completed': return <CheckCircle className="text-blue-500" size={16} />;
      case 'pending': return <AlertCircle className="text-yellow-500" size={16} />;
      default: return null;
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'active': return 'En curso';
      case 'completed': return 'Completado';
      case 'pending': return 'Pendiente';
      default: return status;
    }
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
            Control de Enfermedades
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Seguimiento de salud y tratamientos
          </p>
        </div>
        <button 
          onClick={() => showToast('Nuevo tratamiento registrado', 'success')}
          className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600 transition-colors flex items-center gap-2"
        >
          <Plus size={16} />
          Registrar Tratamiento
        </button>
      </motion.div>

      {/* Alert Banner */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-4"
      >
        <div className="flex items-center gap-3">
          <AlertCircle className="text-yellow-500" />
          <div>
            <p className="font-medium text-yellow-800 dark:text-yellow-300">
              Atención requerida
            </p>
            <p className="text-sm text-yellow-700 dark:text-yellow-400">
              3 aves del Lote A requieren revisión médica
            </p>
          </div>
        </div>
      </motion.div>

      {/* Treatment Summary Cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Tratamientos Activos', value: 2, color: 'bg-green-500' },
          { label: 'Aves en Observación', value: 3, color: 'bg-yellow-500' },
          { label: 'Recuperadas (semana)', value: 12, color: 'bg-blue-500' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <span className="text-gray-500 dark:text-gray-400">{stat.label}</span>
              <div className={`w-10 h-10 ${stat.color} rounded-full flex items-center justify-center`}>
                <span className="text-white font-bold">{stat.value}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Treatments List */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Tratamientos Programados
          </h2>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {treatments.map((treatment) => (
            <motion.div
              key={treatment.id}
              whileHover={{ backgroundColor: darkMode ? '#1f2937' : '#f9fafb' }}
              className="p-6 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${
                  treatment.status === 'active' ? 'bg-green-100 dark:bg-green-900/30' :
                  treatment.status === 'completed' ? 'bg-blue-100 dark:bg-blue-900/30' :
                  'bg-yellow-100 dark:bg-yellow-900/30'
                }`}>
                  {getStatusIcon(treatment.status)}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{treatment.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Calendar size={14} className="text-gray-400" />
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {treatment.startDate} - {treatment.endDate}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  treatment.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                  treatment.status === 'completed' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                  'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                }`}>
                  {getStatusText(treatment.status)}
                </span>
                <button className="text-sm text-green-600 dark:text-green-400 hover:underline">
                  Ver detalles
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default HealthControl;