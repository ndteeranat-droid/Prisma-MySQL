import { z } from 'zod';

export const MenuCategorySchema = z.enum([
  'rice',
  'noodle',
  'drink',
  'dessert',
]);

const isNonSpicyCategory = (category?: string) =>
  category === 'drink' || category === 'dessert';

const BaseMenuSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่อเมนู')
    .max(120, 'ชื่อเมนูต้องไม่เกิน 120 อักขระ'),
  sku: z
    .string()
    .trim()
    .min(1, 'ต้องระบุรหัสสินค้า sku')
    .max(20, 'sku ต้องยาวไม่เกิน 20 อักขระ'),
  shop: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่อร้าน')
    .max(60, 'ชื่อร้านต้องไม่เกิน 60 อักขระ'),
  category: MenuCategorySchema,
  price: z
    .number()
    .min(0, 'ราคาต้องไม่ติดลบ')
    .max(500, 'ราคาต้องไม่เกิน 500 บาท'),
  spicyLevel: z
    .number()
    .int('ระดับความเผ็ดต้องเป็นจำนวนเต็ม')
    .min(0, 'ระดับความเผ็ดต้องอยู่ระหว่าง 0 ถึง 5')
    .max(5, 'ระดับความเผ็ดต้องอยู่ระหว่าง 0 ถึง 5'),
});

export const CreateMenuSchema = BaseMenuSchema.refine(
  (data) => !(isNonSpicyCategory(data.category) && data.spicyLevel !== 0),
  {
    message: 'เมนูประเภท drink หรือ dessert ต้องมี spicyLevel เป็น 0 เท่านั้น',
    path: ['spicyLevel'],
  },
);

export const UpdateMenuSchema = BaseMenuSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) =>
      !(
        isNonSpicyCategory(data.category) &&
        data.spicyLevel !== undefined &&
        data.spicyLevel !== 0
      ),
    {
      message: 'เมนูประเภท drink หรือ dessert ต้องมี spicyLevel เป็น 0 เท่านั้น',
      path: ['spicyLevel'],
    },
  );

export const QueryMenusSchema = z.object({
  category: MenuCategorySchema.optional(),
  maxPrice: z.preprocess(
    (v) => (v === '' ? undefined : v),
    z.coerce
      .number()
      .min(0, 'maxPrice ต้องตั้งแต่ 0 ขึ้นไป')
      .optional(),
  ),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องไม่เกิน 50')
    .default(10),
});

export const SearchMenusSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export const MenuIdSchema = z.object({
  id: z
    .string()
    .regex(/^-?\d+$/, 'id ต้องเป็นจำนวนเต็ม')
    .transform(Number)
    .pipe(
      z
        .number()
        .int()
        .min(-2_147_483_648, 'id อยู่นอกช่วงของชนิด INT')
        .max(2_147_483_647, 'id อยู่นอกช่วงของชนิด INT'),
    ),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;
export type MenuIdDto = z.infer<typeof MenuIdSchema>;
