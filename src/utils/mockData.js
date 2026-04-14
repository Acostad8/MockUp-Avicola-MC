export const mockMetrics = {
  totalBirds: 3210,
  dailyProduction: 1480,
  sickBirds: 23,
  mortality: 2,
  weeklyProduction: [1250, 1320, 1280, 1450, 1380, 1520, 1480],
  environmentalData: {
    temperature: 24.5,
    humidity: 65,
    oxygen: 20.8,
    ph: 7.2
  }
};

export const mockBirds = [
  { id: 1, type: 'Lohmann Brown', age: '32 sem', quantity: 1250, health: 'Sana', status: 'Activa' },
  { id: 2, type: 'Hy-Line Brown', age: '28 sem', quantity: 980, health: 'Sana', status: 'Activa' },
  { id: 3, type: 'Rhode Island', age: '45 sem', quantity: 450, health: 'Enferma', status: 'Tratamiento' },
  { id: 4, type: 'Plymouth Rock', age: '18 sem', quantity: 320, health: 'Sana', status: 'Crecimiento' },
  { id: 5, type: 'Sussex', age: '52 sem', quantity: 210, health: 'Sana', status: 'Activa' },
  { id: 6, type: 'Leghorn', age: '24 sem', quantity: 680, health: 'Sana', status: 'Activa' },
  { id: 7, type: 'Orpington', age: '36 sem', quantity: 150, health: 'Enferma', status: 'Observación' },
];

export const mockInventory = [
  { id: 1, name: 'Alimento balanceado', stock: 2450, unit: 'kg', minStock: 500, status: 'good' },
  { id: 2, name: 'Medicamento A', stock: 120, unit: 'dosis', minStock: 50, status: 'good' },
  { id: 3, name: 'Vitaminas', stock: 25, unit: 'frascos', minStock: 30, status: 'low' },
  { id: 4, name: 'Desinfectante', stock: 8, unit: 'litros', minStock: 10, status: 'critical' },
  { id: 5, name: 'Calcio suplementario', stock: 45, unit: 'kg', minStock: 20, status: 'good' },
];

export const mockSales = [
  { id: 1, client: 'Distribuidora Central', amount: 1250, date: '2024-01-15', items: 'Huevos' },
  { id: 2, client: 'Supermercado Local', amount: 850, date: '2024-01-15', items: 'Huevos' },
  { id: 3, client: 'Restaurante El Granjero', amount: 450, date: '2024-01-14', items: 'Huevos y Aves' },
  { id: 4, client: 'Mercado Municipal', amount: 2100, date: '2024-01-14', items: 'Huevos' },
  { id: 5, client: 'Hotel Las Palmas', amount: 680, date: '2024-01-13', items: 'Huevos' },
];

export const mockUsers = [
  { id: 1, name: 'Admin Principal', role: 'Administrador', email: 'admin@avicola.com', status: 'active' },
  { id: 2, name: 'Juan Pérez', role: 'Trabajador', email: 'juan@avicola.com', status: 'active' },
  { id: 3, name: 'María García', role: 'Supervisor', email: 'maria@avicola.com', status: 'active' },
  { id: 4, name: 'Carlos López', role: 'Veterinario', email: 'carlos@avicola.com', status: 'inactive' },
];