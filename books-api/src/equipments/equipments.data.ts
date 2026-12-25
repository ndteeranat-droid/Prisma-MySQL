export interface EquipmentSeed {
  id: number;
  name: string;
  assetCode: string;
  type: 'camera' | 'laptop' | 'sensor' | 'projector';
  status: 'available' | 'borrowed' | 'repair';
  pricePerDay: number;
  year: number;
  stock: number;
}

export const equipments: EquipmentSeed[] = [
  { id: 1, name: 'Canon EOS R50', assetCode: 'EQ-001', type: 'camera', status: 'available', pricePerDay: 500, year: 2566, stock: 3 },
  { id: 2, name: 'MacBook Pro 14', assetCode: 'EQ-002', type: 'laptop', status: 'borrowed', pricePerDay: 800, year: 2567, stock: 2 },
  { id: 3, name: 'DHT22 Temp Sensor', assetCode: 'EQ-003', type: 'sensor', status: 'available', pricePerDay: 50, year: 2565, stock: 10 },
  { id: 4, name: 'Epson EB-X51', assetCode: 'EQ-004', type: 'projector', status: 'repair', pricePerDay: 0, year: 2564, stock: 0 },
  { id: 5, name: 'Sony Alpha A6400', assetCode: 'EQ-005', type: 'camera', status: 'available', pricePerDay: 550, year: 2565, stock: 2 },
  { id: 6, name: 'Dell Latitude 5440', assetCode: 'EQ-006', type: 'laptop', status: 'available', pricePerDay: 450, year: 2566, stock: 5 },
  { id: 7, name: 'ESP32 DevKit V1', assetCode: 'EQ-007', type: 'sensor', status: 'available', pricePerDay: 40, year: 2566, stock: 15 },
  { id: 8, name: 'BenQ MH560', assetCode: 'EQ-008', type: 'projector', status: 'available', pricePerDay: 350, year: 2565, stock: 4 },
  { id: 9, name: 'Lenovo ThinkPad X1', assetCode: 'EQ-009', type: 'laptop', status: 'available', pricePerDay: 700, year: 2567, stock: 1 },
  { id: 10, name: 'Ultrasonic HC-SR04', assetCode: 'EQ-010', type: 'sensor', status: 'available', pricePerDay: 30, year: 2564, stock: 0 },
];
