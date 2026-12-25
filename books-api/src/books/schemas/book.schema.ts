import { z } from 'zod'; // นำเข้า Zod สำหรับนิยาม schema และสร้าง TypeScript type

export const BookCategorySchema = z.enum([ // กำหนดหมวดหมู่หนังสือที่อนุญาตให้ใช้งานได้
  'hardware',
  'system',
  'programming',
  'database',
  'network',
  'security',
  'ai',
]);

export const CreateBookSchema = z.object({ // schema สำหรับตรวจสอบข้อมูลตอนสร้างหนังสือใหม่
  title: z.string().trim().min(1, 'ต้องระบุชื่อหนังสือ').max(150), // ชื่อหนังสือ ห้ามว่าง และยาวไม่เกิน 150 ตัวอักษร
  author: z.string().trim().min(1, 'ต้องระบุชื่อผู้แต่ง').max(100), // ชื่อผู้แต่ง ห้ามว่าง และยาวไม่เกิน 100 ตัวอักษร
  category: BookCategorySchema, // หมวดหมู่ต้องตรงกับ enum ที่กำหนดไว้
  price: z.number().int('ราคาต้องเป็นจำนวนเต็ม') // ราคาต้องเป็นจำนวนเต็ม
    .min(0, 'ราคาต้องไม่ติดลบ').max(10000), // ราคาต้องอยู่ระหว่าง 0 ถึง 10000
  year: z.number().int().min(2500).max(2600), // ปีพิมพ์ต้องเป็นจำนวนเต็มระหว่าง 2500 ถึง 2600
  isbn: z.string().trim()
    .min(1, 'isbn ต้องไม่เป็นข้อความว่าง')
    .max(17, 'isbn ต้องยาวไม่เกิน 17 อักขระ')
    .optional(),
  stock: z.number()
    .int('stock ต้องเป็นจำนวนเต็ม')
    .min(0, 'stock ต้องไม่ติดลบ')
    .max(2_147_483_647, 'stock เกินค่าสูงสุดของชนิด INT')
    .optional(),
});

export const UpdateBookSchema = CreateBookSchema // schema สำหรับแก้ไขข้อมูลหนังสือแบบบางส่วน
  .partial() // ทำให้ทุกฟิลด์ใน CreateBookSchema เป็น optional
  .strict() // ห้ามส่งฟิลด์นอกเหนือจากที่กำหนดไว้
  .refine((data) => Object.keys(data).length > 0, { // บังคับให้ส่งข้อมูลมาแก้ไขอย่างน้อย 1 เขตข้อมูล
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryBooksSchema = z.object({ // schema สำหรับตรวจสอบ query string ตอนดึงรายการหนังสือ
  category: BookCategorySchema.optional(), // กรองตามหมวดหมู่ (ไม่บังคับส่ง)
  page: z.coerce // แปลงค่า page จาก query string เป็นตัวเลข
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1), // ค่าเริ่มต้นหน้า 1
  limit: z.coerce // แปลงค่า limit จาก query string เป็นตัวเลข
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10), // ค่าเริ่มต้น 10 รายการต่อหน้า
});

export const SearchBooksSchema = z.object({ // schema สำหรับตรวจสอบคำค้นหา `q` ใน query string
  q: z.string({ error: 'ต้องระบุคำค้น q ใน Query String' }) // บังคับให้มี `q`
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'), // ตัดช่องว่างหัวท้ายและห้ามว่าง
});

export const BookIdSchema = z.object({ // schema สำหรับรับ params object ที่มี property ชื่อ `id`
  id: z.string()
    .regex(/^-?\d+$/, 'id ต้องเป็นจำนวนเต็ม')
    .transform(Number)
    .pipe(
      z.number().int()
        .min(-2_147_483_648, 'id อยู่นอกช่วงของชนิด INT')
        .max(2_147_483_647, 'id อยู่นอกช่วงของชนิด INT'),
    ),
});

export type CreateBookDto = z.infer<typeof CreateBookSchema>; // สร้าง type สำหรับข้อมูลสร้างหนังสือ
export type UpdateBookDto = z.infer<typeof UpdateBookSchema>; // สร้าง type สำหรับข้อมูลแก้ไขหนังสือ
export type QueryBooksDto = z.infer<typeof QueryBooksSchema>; // สร้าง type สำหรับ query params ของรายการหนังสือ
export type SearchBooksDto = z.infer<typeof SearchBooksSchema>; // สร้าง type สำหรับ query params การค้นหา
export type BookIdDto = z.infer<typeof BookIdSchema>; // สร้าง type `{ id: number }` สำหรับ route param `id`