export const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'Home' },
  { id: 'birds', label: 'Aves', icon: 'Bird' }, // Cambiado de 'Chicken' a 'Bird'
  { id: 'environment', label: 'Ambiente', icon: 'Thermometer' },
  { id: 'health', label: 'Salud', icon: 'Heart' },
  { id: 'inventory', label: 'Inventario', icon: 'Package' },
  { id: 'sales', label: 'Ventas', icon: 'DollarSign' },
  { id: 'users', label: 'Usuarios', icon: 'Users' },
];

export const HEALTH_STATUS = {
  healthy: { label: 'Sana', color: 'green' },
  sick: { label: 'Enferma', color: 'red' },
  treatment: { label: 'En tratamiento', color: 'yellow' },
  observation: { label: 'Observación', color: 'orange' },
};

export const BIRD_TYPES = [
  'Lohmann Brown',
  'Hy-Line Brown',
  'Rhode Island',
  'Plymouth Rock',
  'Sussex',
  'Leghorn',
  'Orpington',
];

export const ALERT_THRESHOLDS = {
  temperature: { min: 18, max: 28 },
  humidity: { min: 50, max: 70 },
  oxygen: { min: 19, max: 21 },
  ph: { min: 6.5, max: 7.5 },
};