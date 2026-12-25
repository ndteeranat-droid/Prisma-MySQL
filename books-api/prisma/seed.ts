import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client.js';
import { books } from '../src/books/books.data.js';
import { equipments } from '../src/equipments/equipments.data.js';
import { menus } from '../src/menus/menus.data.js';
import { bookings } from '../src/bookings/bookings.data.js';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('ต้องกำหนด DATABASE_URL');
const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) });

try {
  await prisma.$transaction([
    ...books.map((book) =>
      prisma.book.upsert({
        where: { id: book.id },
        create: book,
        update: {},
      }),
    ),
    ...equipments.map((equipment) =>
      prisma.equipment.upsert({
        where: { id: equipment.id },
        create: equipment,
        update: {},
      }),
    ),
    ...menus.map((menu) =>
      prisma.menu.upsert({
        where: { id: menu.id },
        create: menu,
        update: {},
      }),
    ),
    ...bookings.map((booking) =>
      prisma.booking.upsert({
        where: { id: booking.id },
        create: booking,
        update: {},
      }),
    ),
  ]);
  console.log(
    'ข้อมูลตั้งต้นพร้อมแล้ว',
    'books:', books.length,
    'equipments:', equipments.length,
    'menus:', menus.length,
    'bookings:', bookings.length,
  );
} finally {
  await prisma.$disconnect();
}
