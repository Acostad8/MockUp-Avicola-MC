import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, Search, MoreVertical, Shield, User } from 'lucide-react';
import { mockUsers } from '../../utils/mockData';

const UsersManagement = ({ darkMode, showToast }) => {
  const [users] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleIcon = (role) => {
    return role === 'Administrador' ? Shield : User;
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
            Gestión de Usuarios
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Administra roles y permisos del sistema
          </p>
        </div>
        <button 
          onClick={() => showToast('Nuevo usuario agregado correctamente', 'success')}
          className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600 transition-colors flex items-center gap-2"
        >
          <Plus size={16} />
          Agregar Usuario
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Usuarios', value: users.length, color: 'bg-blue-500' },
          { label: 'Administradores', value: users.filter(u => u.role === 'Administrador').length, color: 'bg-purple-500' },
          { label: 'Usuarios Activos', value: users.filter(u => u.status === 'active').length, color: 'bg-green-500' },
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
                <Users className="text-white" size={20} />
              </div>
            </div>
            <p className="text-3xl font-bold mt-2 text-gray-900 dark:text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Users List */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar usuarios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white placeholder-gray-400"
            />
          </div>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {filteredUsers.map((user, index) => {
            const RoleIcon = getRoleIcon(user.role);
            
            return (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ backgroundColor: darkMode ? '#1f2937' : '#f9fafb' }}
                className="p-6 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    user.role === 'Administrador' 
                      ? 'bg-purple-100 dark:bg-purple-900/30' 
                      : 'bg-gray-100 dark:bg-gray-700'
                  }`}>
                    <span className="text-lg font-medium text-gray-700 dark:text-gray-300">
                      {user.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                      <span className={`w-2 h-2 rounded-full ${
                        user.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                      }`}></span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <RoleIcon size={16} className="text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">{user.role}</span>
                  </div>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default UsersManagement;