// App.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Sun, Moon, Home, BarChart2, Users, Package, 
  DollarSign, Thermometer, Activity, AlertCircle, TrendingUp,
  Egg, Chicken, Skull, Heart, Search, Filter, MoreVertical,
  Download, Calendar, ChevronDown, Bell, Settings, LogOut,
  PieChart, LineChart, BarChart, ShoppingCart, Truck
} from 'lucide-react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend, Filler
);

// Componente Loader
const Loader = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-gray-900"
  >
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full"
    />
  </motion.div>
);

// Componente Toast
const Toast = ({ message, type, onClose }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 20 }}
    className={`fixed bottom-4 right-4 z-50 px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 ${
      type === 'success' ? 'bg-green-500' : 
      type === 'warning' ? 'bg-yellow-500' : 
      'bg-red-500'
    } text-white`}
  >
    {type === 'success' && <TrendingUp size={20} />}
    {type === 'warning' && <AlertCircle size={20} />}
    {type === 'error' && <X size={20} />}
    <span>{message}</span>
    <button onClick={onClose} className="ml-4 hover:opacity-75">
      <X size={18} />
    </button>
  </motion.div>
);

// Componente Tarjeta Métrica
const MetricCard = ({ title, value, change, icon: Icon, color }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>
        <h3 className="text-3xl font-bold mt-2 text-gray-900 dark:text-white">{value}</h3>
        {change && (
          <p className={`text-sm mt-2 ${change > 0 ? 'text-green-500' : 'text-red-500'}`}>
            {change > 0 ? '+' : ''}{change}% vs ayer
          </p>
        )}
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </motion.div>
);

// Componente Gráfica de Producción
const ProductionChart = ({ darkMode }) => {
  const data = {
    labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    datasets: [
      {
        label: 'Producción de huevos',
        data: [1250, 1320, 1280, 1450, 1380, 1520, 1480],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        grid: { color: darkMode ? '#374151' : '#e5e7eb' },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  return <Line data={data} options={options} />;
};

// Componente Tabla de Aves
const BirdsTable = ({ darkMode }) => {
  const birds = [
    { id: 1, type: 'Lohmann Brown', age: '32 sem', quantity: 1250, health: 'Sana', status: 'Activa' },
    { id: 2, type: 'Hy-Line Brown', age: '28 sem', quantity: 980, health: 'Sana', status: 'Activa' },
    { id: 3, type: 'Rhode Island', age: '45 sem', quantity: 450, health: 'Enferma', status: 'Tratamiento' },
    { id: 4, type: 'Plymouth Rock', age: '18 sem', quantity: 320, health: 'Sana', status: 'Crecimiento' },
    { id: 5, type: 'Sussex', age: '52 sem', quantity: 210, health: 'Sana', status: 'Activa' },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Tipo</th>
            <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Edad</th>
            <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Cantidad</th>
            <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Salud</th>
            <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Estado</th>
            <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400"></th>
          </tr>
        </thead>
        <tbody>
          {birds.map((bird) => (
            <motion.tr
              key={bird.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ backgroundColor: darkMode ? '#1f2937' : '#f9fafb' }}
              className="border-b border-gray-100 dark:border-gray-800"
            >
              <td className="py-4 px-4 text-gray-900 dark:text-white">{bird.type}</td>
              <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{bird.age}</td>
              <td className="py-4 px-4 text-gray-900 dark:text-white font-medium">{bird.quantity}</td>
              <td className="py-4 px-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  bird.health === 'Sana' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                }`}>
                  {bird.health}
                </span>
              </td>
              <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{bird.status}</td>
              <td className="py-4 px-4">
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                  <MoreVertical size={16} />
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Componente Monitoreo Ambiental
const EnvironmentalMonitor = ({ darkMode }) => {
  const metrics = [
    { label: 'Temperatura', value: '24.5°C', status: 'normal', icon: Thermometer },
    { label: 'Humedad', value: '65%', status: 'normal', icon: Activity },
    { label: 'Oxígeno', value: '20.8%', status: 'warning', icon: Activity },
    { label: 'pH', value: '7.2', status: 'normal', icon: Activity },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <motion.div
          key={index}
          whileHover={{ scale: 1.02 }}
          className={`p-4 rounded-xl border ${
            metric.status === 'warning' 
              ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' 
              : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
          }`}
        >
          <div className="flex items-center gap-3">
            <metric.icon size={20} className={metric.status === 'warning' ? 'text-yellow-500' : 'text-green-500'} />
            <span className="text-sm text-gray-600 dark:text-gray-400">{metric.label}</span>
          </div>
          <p className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">{metric.value}</p>
        </motion.div>
      ))}
    </div>
  );
};

// Componente Inventario
const InventoryList = ({ darkMode }) => {
  const items = [
    { name: 'Alimento balanceado', stock: 2450, unit: 'kg', min: 500, status: 'good' },
    { name: 'Medicamento A', stock: 120, unit: 'dosis', min: 50, status: 'good' },
    { name: 'Vitaminas', stock: 25, unit: 'frascos', min: 30, status: 'low' },
    { name: 'Desinfectante', stock: 8, unit: 'litros', min: 10, status: 'critical' },
  ];

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <motion.div
          key={index}
          whileHover={{ x: 4 }}
          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
        >
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Stock mínimo: {item.min} {item.unit}
            </p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {item.stock} <span className="text-sm font-normal">{item.unit}</span>
            </p>
            <span className={`text-xs px-2 py-1 rounded-full ${
              item.status === 'good' ? 'bg-green-100 text-green-700' :
              item.status === 'low' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {item.status === 'good' ? 'Stock OK' : item.status === 'low' ? 'Stock bajo' : 'Crítico'}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// Componente Principal
const App = () => {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'birds', label: 'Aves', icon: Chicken },
    { id: 'environment', label: 'Ambiente', icon: Thermometer },
    { id: 'health', label: 'Salud', icon: Heart },
    { id: 'inventory', label: 'Inventario', icon: Package },
    { id: 'sales', label: 'Ventas', icon: DollarSign },
    { id: 'users', label: 'Usuarios', icon: Users },
  ];

  return (
    <>
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
          {/* Header */}
          <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                  </button>
                  <div className="flex items-center gap-2">
                    <Egg className="text-green-500" size={28} />
                    <span className="text-xl font-bold text-gray-900 dark:text-white">AvícolaPro</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 relative">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  </button>
                  <div className="flex items-center gap-3 ml-4">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-medium">
                      A
                    </div>
                    <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Admin
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Sidebar */}
          <aside className={`
            fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
            transform transition-transform duration-300 ease-in-out
            ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            mt-16 lg:mt-0
          `}>
            <nav className="p-4 space-y-2">
              {menuItems.map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ x: 4 }}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    activeTab === item.id
                      ? 'bg-green-500 text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:ml-64 p-4 sm:p-6 lg:p-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Dashboard View */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                      <p className="text-gray-500 dark:text-gray-400">Bienvenido de vuelta, Admin</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700">
                        <Calendar size={16} className="inline mr-2" />
                        Últimos 7 días
                      </button>
                      <button className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600">
                        <Download size={16} className="inline mr-2" />
                        Exportar
                      </button>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <MetricCard
                      title="Total de Aves"
                      value="3,210"
                      change={2.5}
                      icon={Chicken}
                      color="bg-blue-500"
                    />
                    <MetricCard
                      title="Producción Diaria"
                      value="1,480"
                      change={-1.2}
                      icon={Egg}
                      color="bg-green-500"
                    />
                    <MetricCard
                      title="Aves Enfermas"
                      value="23"
                      change={-5.0}
                      icon={Heart}
                      color="bg-yellow-500"
                    />
                    <MetricCard
                      title="Mortalidad"
                      value="2"
                      change={-33.3}
                      icon={Skull}
                      color="bg-red-500"
                    />
                  </div>

                  {/* Charts */}
                  <div className="grid lg:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Producción Semanal</h2>
                      <ProductionChart darkMode={darkMode} />
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Distribución de Aves</h2>
                      <BirdsTable darkMode={darkMode} />
                    </div>
                  </div>
                </div>
              )}

              {/* Birds Management */}
              {activeTab === 'birds' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gestión de Aves</h1>
                    <button 
                      onClick={() => showToast('Nuevo lote de aves registrado', 'success')}
                      className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600"
                    >
                      + Agregar Lote
                    </button>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Search size={20} className="text-gray-400" />
                        <input
                          type="text"
                          placeholder="Buscar por tipo, edad o estado..."
                          className="bg-transparent border-none focus:outline-none text-gray-900 dark:text-white placeholder-gray-400"
                        />
                      </div>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                        <Filter size={16} />
                        Filtros
                      </button>
                    </div>
                    <BirdsTable darkMode={darkMode} />
                  </div>
                </div>
              )}

              {/* Environmental Monitoring */}
              {activeTab === 'environment' && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Monitoreo Ambiental</h1>
                  
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                    <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Condiciones Actuales</h2>
                    <EnvironmentalMonitor darkMode={darkMode} />
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                    <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Histórico de Temperatura</h2>
                    <ProductionChart darkMode={darkMode} />
                  </div>
                </div>
              )}

              {/* Health Control */}
              {activeTab === 'health' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Control de Enfermedades</h1>
                    <button 
                      onClick={() => showToast('Nuevo registro de salud agregado', 'success')}
                      className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600"
                    >
                      + Registrar Tratamiento
                    </button>
                  </div>

                  <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="text-yellow-500" />
                      <span className="text-yellow-700 dark:text-yellow-400">Atención: 3 aves requieren revisión médica</span>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="p-4">
                      <h2 className="font-semibold mb-4 text-gray-900 dark:text-white">Tratamientos Activos</h2>
                      <div className="space-y-3">
                        {['Antibiótico - Lote A', 'Vitaminas - Lote B', 'Desparasitante - Lote C'].map((treatment, i) => (
                          <motion.div
                            key={i}
                            whileHover={{ x: 4 }}
                            className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                          >
                            <span className="text-gray-900 dark:text-white">{treatment}</span>
                            <span className="text-sm text-green-600 dark:text-green-400">En curso</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Inventory */}
              {activeTab === 'inventory' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Inventario</h1>
                    <button 
                      onClick={() => showToast('Inventario actualizado', 'success')}
                      className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600"
                    >
                      + Agregar Insumo
                    </button>
                  </div>

                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="text-red-500" />
                      <span className="text-red-700 dark:text-red-400">Alerta: 2 productos con stock bajo</span>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                    <InventoryList darkMode={darkMode} />
                  </div>
                </div>
              )}

              {/* Sales & Finance */}
              {activeTab === 'sales' && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Ventas y Finanzas</h1>
                  
                  <div className="grid sm:grid-cols-3 gap-4">
                    <MetricCard title="Ingresos Hoy" value="$1,250" change={8.2} icon={DollarSign} color="bg-green-500" />
                    <MetricCard title="Ingresos Mes" value="$32,450" change={12.5} icon={TrendingUp} color="bg-blue-500" />
                    <MetricCard title="Ganancia Neta" value="$18,230" change={5.3} icon={BarChart} color="bg-purple-500" />
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                    <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Últimas Transacciones</h2>
                    <div className="space-y-3">
                      {[
                        { client: 'Distribuidora Central', amount: 1250, date: 'Hoy, 10:30' },
                        { client: 'Supermercado Local', amount: 850, date: 'Hoy, 09:15' },
                        { client: 'Restaurante El Granjero', amount: 450, date: 'Ayer, 16:45' },
                      ].map((tx, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ x: 4 }}
                          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                        >
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{tx.client}</p>
                            <p className="text-sm text-gray-500">{tx.date}</p>
                          </div>
                          <p className="font-semibold text-green-600 dark:text-green-400">+${tx.amount}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Users */}
              {activeTab === 'users' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Usuarios</h1>
                    <button 
                      onClick={() => showToast('Usuario agregado correctamente', 'success')}
                      className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600"
                    >
                      + Agregar Usuario
                    </button>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="p-4">
                      {[
                        { name: 'Admin Principal', role: 'Administrador', email: 'admin@avicola.com' },
                        { name: 'Juan Pérez', role: 'Trabajador', email: 'juan@avicola.com' },
                        { name: 'María García', role: 'Supervisor', email: 'maria@avicola.com' },
                      ].map((user, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ x: 4 }}
                          className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700 last:border-0"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                              <span className="text-green-700 dark:text-green-400 font-medium">
                                {user.name.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                              <p className="text-sm text-gray-500">{user.email}</p>
                            </div>
                          </div>
                          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-xs text-gray-700 dark:text-gray-300">
                            {user.role}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </main>
        </div>

        {/* Toast Notifications */}
        <AnimatePresence>
          {toast && (
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default App;