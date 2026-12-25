import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, type Menu } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateMenuDto, UpdateMenuDto } from './schemas/menu.schema.js';

@Injectable()
export class MenusService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(category?: string, maxPrice?: number, page = 1, limit = 10) {
    const where: Prisma.MenuWhereInput = {
      ...(category ? { category } : {}),
      ...(maxPrice !== undefined ? { price: { lte: maxPrice } } : {}),
    };

    return this.prisma.$transaction(async (tx) => {
      const total = await tx.menu.count({ where });
      const totalPages = Math.ceil(total / limit);
      const data =
        page > totalPages
          ? []
          : await tx.menu.findMany({
              where,
              skip: (page - 1) * limit,
              take: limit,
              orderBy: { id: 'asc' },
            });

      return {
        data: data.map((item) => this.toResponse(item)),
        meta: { page, limit, total, totalPages },
      };
    });
  }

  async search(q: string) {
    const needle = q.trim().toLowerCase();
    const rows = await this.prisma.$queryRaw<Menu[]>`
      SELECT id, name, sku, shop, category, price, spicyLevel, createdAt
      FROM menus
      WHERE LOCATE(
        CAST(${needle} AS BINARY),
        CAST(LOWER(CONCAT(name, ' ', shop, ' ', sku)) AS BINARY)
      ) > 0
      ORDER BY id ASC
    `;
    return rows.map((item) => this.toResponse(item));
  }

  async findOne(id: number) {
    const found = await this.prisma.menu.findUnique({ where: { id } });
    if (!found) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    return this.toResponse(found);
  }

  async create(dto: CreateMenuDto) {
    try {
      const created = await this.prisma.menu.create({ data: dto });
      return this.toResponse(created);
    } catch (error) {
      throw this.toHttpError(error);
    }
  }

  async update(id: number, dto: UpdateMenuDto) {
    const existing = await this.prisma.menu.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }

    const mergedCategory = dto.category ?? existing.category;
    const mergedSpicyLevel = dto.spicyLevel ?? existing.spicyLevel;
    if (
      (mergedCategory === 'drink' || mergedCategory === 'dessert') &&
      mergedSpicyLevel !== 0
    ) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'spicyLevel',
            message:
              'เมนูประเภท drink หรือ dessert ต้องมี spicyLevel เป็น 0 เท่านั้น',
          },
        ],
      });
    }

    try {
      const updated = await this.prisma.menu.update({
        where: { id },
        data: dto,
      });
      return this.toResponse(updated);
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.menu.delete({ where: { id } });
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  private toResponse(item: Menu) {
    return { ...item, price: item.price.toNumber() };
  }

  private toHttpError(error: unknown, id?: number): unknown {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
      return error;
    }

    if (error.code === 'P2025' && id !== undefined) {
      return new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }

    if (error.code === 'P2002') {
      return new ConflictException({
        statusCode: 409,
        message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
        errors: [{ field: 'sku', message: 'sku นี้ถูกใช้ไปแล้ว' }],
      });
    }

    if (error.code === 'P2000') {
      const details = error.meta?.driverAdapterError as
        | { cause?: { column?: string } }
        | undefined;
      const column = details?.cause?.column ?? error.meta?.column_name;
      return new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: typeof column === 'string' ? column : 'body',
            message: 'ข้อความยาวเกินขนาดที่ฐานข้อมูลรับได้',
          },
        ],
      });
    }

    return error;
  }
}
