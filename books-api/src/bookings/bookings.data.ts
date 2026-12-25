export interface BookingSeed {
  id: number;
  room: 'R301' | 'R302' | 'R401' | 'R402';
  bookingCode: string;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const bookings: BookingSeed[] = [
  { id: 1, room: 'R301', bookingCode: 'BK-001', bookedBy: 'Teeranat Thapna', date: '2026-12-10', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookingCode: 'BK-002', bookedBy: 'Somchai Jaidee', date: '2026-12-10', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookingCode: 'BK-003', bookedBy: 'Suda Rakrian', date: '2026-12-11', startHour: 10, hours: 1 },
  { id: 4, room: 'R402', bookingCode: 'BK-004', bookedBy: 'Narin Wongchai', date: '2026-12-11', startHour: 14, hours: 2 },
  { id: 5, room: 'R301', bookingCode: 'BK-005', bookedBy: 'Pimchanok Srisai', date: '2026-12-12', startHour: 8, hours: 3 },
  { id: 6, room: 'R302', bookingCode: 'BK-006', bookedBy: 'Kittipong Chaiya', date: '2026-12-12', startHour: 15, hours: 2 },
  { id: 7, room: 'R401', bookingCode: 'BK-007', bookedBy: 'Anucha Promma', date: '2026-12-13', startHour: 9, hours: 4 },
  { id: 8, room: 'R402', bookingCode: 'BK-008', bookedBy: 'Sirin Jaingam', date: '2026-12-13', startHour: 16, hours: 2 },
  { id: 9, room: 'R301', bookingCode: 'BK-009', bookedBy: 'Paweena Sukcharoen', date: '2026-12-14', startHour: 10, hours: 2 },
  { id: 10, room: 'R302', bookingCode: 'BK-010', bookedBy: 'Thanakrit Wongruang', date: '2026-12-14', startHour: 13, hours: 4 },
];
