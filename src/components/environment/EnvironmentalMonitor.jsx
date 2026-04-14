import React from 'react';
import { motion } from 'framer-motion';
import { Thermometer, Droplets, Wind, Activity, AlertTriangle } from 'lucide-react';
import EnvironmentalChart from './EnvironmentalChart';
import { mockMetrics } from '../../utils/mockData';

const EnvironmentalMonitor = ({ darkMode }) => {
  const [metrics] = React.useState([
    { 
      label: 'Temperatura', 
      value: `${mockMetrics.environmentalData.temperature}°C`, 
      icon: Thermometer,
      status: 'normal',
      color: 'text-orange-500'
    },
    { 
      label: 'Humedad', 
      value: `${mockMetrics.environmentalData.humidity}%`, 
      icon: Droplets,
      status: 'normal',
      color: 'text-blue-500'
    },
    { 
      label: 'Oxígeno', 
      value: `${mockMetrics.environmentalData.oxygen}%`, 
      icon: Wind,
      status: 'warning',
      color: 'text-cyan-500'
    },
    { 
      label: 'pH', 
      value: mockMetrics.environmentalData.ph, 
      icon: Activity,
      status: 'normal',
      color: 'text-purple-500'
    },
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Monitoreo Ambiental
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Condiciones en tiempo real del galpón
        </p>
      </div>

      {/* Alert Banner */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-4"
      >
        <div className="flex items-center gap-3">
          <AlertTriangle className="text-yellow-500" size={20} />
          <div>
            <p className="font-medium text-yellow-800 dark:text-yellow-300">
              Nivel de oxígeno bajo
            </p>
            <p className="text-sm text-yellow-700 dark:text-yellow-400">
              Se recomienda aumentar la ventilación
            </p>
          </div>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className={`p-6 rounded-2xl border ${
              metric.status === 'warning' 
                ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' 
                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                <metric.icon size={20} className={metric.color} />
              </div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {metric.label}
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {metric.value}
            </p>
            <div className="mt-3">
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(parseFloat(metric.value) / 40) * 100}%` }}
                  className={`h-full ${
                    metric.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
      >
        <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
          Histórico de Temperatura y Humedad
        </h2>
        <EnvironmentalChart darkMode={darkMode} />
      </motion.div>
    </div>
  );
};

export default EnvironmentalMonitor;