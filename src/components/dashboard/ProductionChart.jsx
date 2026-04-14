import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Area, ResponsiveContainer } from 'recharts';
import { mockMetrics } from '../../utils/mockData';

const ProductionChart = ({ darkMode }) => {
  const data = [
    { day: 'Lun', production: 1250 },
    { day: 'Mar', production: 1320 },
    { day: 'Mié', production: 1280 },
    { day: 'Jue', production: 1450 },
    { day: 'Vie', production: 1380 },
    { day: 'Sáb', production: 1520 },
    { day: 'Dom', production: 1480 },
  ];

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
          <XAxis 
            dataKey="day" 
            stroke={darkMode ? '#9ca3af' : '#6b7280'}
          />
          <YAxis 
            stroke={darkMode ? '#9ca3af' : '#6b7280'}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: darkMode ? '#1f2937' : '#ffffff',
              border: 'none',
              borderRadius: '8px',
              color: darkMode ? '#f3f4f6' : '#111827',
            }}
          />
          <Area 
            type="monotone" 
            dataKey="production" 
            stroke="#22c55e" 
            fill="rgba(34, 197, 94, 0.1)" 
          />
          <Line 
            type="monotone" 
            dataKey="production" 
            stroke="#22c55e" 
            strokeWidth={2}
            dot={{ fill: '#22c55e', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProductionChart;