import React from 'react';
import { motion } from 'framer-motion';
import { Bird, Egg, Heart, Activity } from 'lucide-react'; // Cambiado Chicken por Bird, Skull por Activity
import MetricCard from '../common/MetricCard';
import { mockMetrics } from '../../utils/mockData';

const MetricsGrid = ({ darkMode }) => {
  const metrics = [
    {
      title: 'Total de Aves',
      value: mockMetrics.totalBirds.toLocaleString(),
      change: 2.5,
      icon: Bird, // Cambiado de Chicken a Bird
      color: 'bg-blue-500'
    },
    {
      title: 'Producción Diaria',
      value: mockMetrics.dailyProduction.toLocaleString(),
      change: -1.2,
      icon: Egg,
      color: 'bg-green-500'
    },
    {
      title: 'Aves en Tratamiento',
      value: mockMetrics.sickBirds,
      change: -5.0,
      icon: Heart,
      color: 'bg-yellow-500'
    },
    {
      title: 'Mortalidad (semanal)',
      value: mockMetrics.mortality,
      change: -33.3,
      icon: Activity, // Cambiado de Skull a Activity
      color: 'bg-red-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <MetricCard {...metric} darkMode={darkMode} />
        </motion.div>
      ))}
    </div>
  );
};

export default MetricsGrid;