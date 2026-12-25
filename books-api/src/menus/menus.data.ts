export interface MenuSeed {
  id: number;
  name: string;
  sku: string;
  shop: string;
  category: 'rice' | 'noodle' | 'drink' | 'dessert';
  price: number;
  spicyLevel: number;
}

export const menus: MenuSeed[] = [
  { id: 1, name: 'ข้าวผัดกะเพราหมูสับ', sku: 'MN-001', shop: 'ป้าแดงตามสั่ง', category: 'rice', price: 45, spicyLevel: 4 },
  { id: 2, name: 'ก๋วยเตี๋ยวต้มยำน้ำข้น', sku: 'MN-002', shop: 'ลุงชัยก๋วยเตี๋ยว', category: 'noodle', price: 50, spicyLevel: 3 },
  { id: 3, name: 'ชาไทยเย็น', sku: 'MN-003', shop: 'Cafe Maejo', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 4, name: 'บัวลอยไข่หวาน', sku: 'MN-004', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 5, name: 'ข้าวมันไก่ต้ม', sku: 'MN-005', shop: 'เจ๊หมวยข้าวมันไก่', category: 'rice', price: 50, spicyLevel: 0 },
  { id: 6, name: 'ข้าวซอยไก่', sku: 'MN-006', shop: 'ครัวล้านนา', category: 'noodle', price: 60, spicyLevel: 2 },
  { id: 7, name: 'ผัดไทยกุ้งสด', sku: 'MN-007', shop: 'ป้าแดงตามสั่ง', category: 'noodle', price: 65, spicyLevel: 1 },
  { id: 8, name: 'กาแฟอเมริกาโน่เย็น', sku: 'MN-008', shop: 'Cafe Maejo', category: 'drink', price: 45, spicyLevel: 0 },
  { id: 9, name: 'ข้าวคลุกกะปิ', sku: 'MN-009', shop: 'ครัวบ้านสวน', category: 'rice', price: 55, spicyLevel: 1 },
  { id: 10, name: 'ทับทิมกรอบกะทิสด', sku: 'MN-010', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 35, spicyLevel: 0 },
];
