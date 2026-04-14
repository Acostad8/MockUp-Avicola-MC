import React from 'react';
import { motion } from 'framer-motion';
import { Egg } from 'lucide-react';

const Loader = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white dark:bg-gray-900"
  >
    <motion.div
      animate={{ 
        rotate: 360,
        scale: [1, 1.2, 1],
      }}
      transition={{ 
        rotate: { duration: 2, repeat: Infinity, ease: "linear" },
        scale: { duration: 1, repeat: Infinity, ease: "easeInOut" }
      }}
      className="mb-4"
    >
      <Egg size={48} className="text-green-500" />
    </motion.div>
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: 200 }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="h-1 bg-green-500 rounded-full"
    />
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-4 text-gray-600 dark:text-gray-400"
    >
      Cargando AvícolaPro...
    </motion.p>
  </motion.div>
);

export default Loader;