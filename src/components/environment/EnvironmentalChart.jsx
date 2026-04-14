// src/components/environment/EnvironmentalChart.jsx
import React, { useRef, useEffect } from 'react';
import { Line } from 'react-chartjs-2';

const EnvironmentalChart = ({ darkMode }) => {
  const chartRef = useRef(null);

  const data = {
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
    datasets: [
      {
        label: 'Temperatura (°C)',
        data: [22, 21, 23, 26, 27, 24],
        borderColor: '#f97316',
        backgroundColor: 'rgba(249, 115, 22, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        yAxisID: 'y',
      },
      {
        label: 'Humedad (%)',
        data: [68, 70, 65, 60, 58, 63],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        yAxisID: 'y1',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: darkMode ? '#d1d5db' : '#374151',
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: darkMode ? '#1f2937' : '#ffffff',
        titleColor: darkMode ? '#f3f4f6' : '#111827',
        bodyColor: darkMode ? '#d1d5db' : '#374151',
      },
    },
    scales: {
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        grid: { color: darkMode ? '#374151' : '#e5e7eb' },
        ticks: { color: darkMode ? '#9ca3af' : '#6b7280' },
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        grid: { drawOnChartArea: false },
        ticks: { color: darkMode ? '#9ca3af' : '#6b7280' },
      },
      x: {
        type: 'category',
        ticks: { color: darkMode ? '#9ca3af' : '#6b7280' },
      },
    },
  };

  useEffect(() => {
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, []);

  return (
    <div className="h-80">
      <Line 
        ref={chartRef}
        data={data} 
        options={options}
        redraw={true}
      />
    </div>
  );
};

export default EnvironmentalChart;