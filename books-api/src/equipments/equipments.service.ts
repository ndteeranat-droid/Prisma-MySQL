import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, type Equipment } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  CreateEquipmentDto,
  UpdateEquipmentDto,
} from './schemas/equipment.schema.js';

@Injectable()
export class EquipmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(type?: string, status?: string, page = 1, limit = 10) {
    const where: Prisma.EquipmentWhereInput = {
      ...(type ? { type } : {}),
      ...(status ? { status } : {}),
    };

    return this.prisma.$transaction(async (tx) => {
      const total = await tx.equipment.count({ where });
      const totalPages = Math.ceil(total / limit);
      const data =
        page > totalPages
          ? []
          : await tx.equipment.findMany({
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
    const rows = await this.prisma.$queryRaw<Equipment[]>`
      SELECT id, name, assetCode, type, status, pricePerDay, year, stock, createdAt
      FROM equipments
      WHERE LOCATE(
        CAST(${needle} AS BINARY),
        CAST(LOWER(CONCAT(name, ' ', assetCode)) AS BINARY)
      ) > 0
      ORDER BY id ASC
    `;
    return rows.map((item) => this.toResponse(item));
  }

  async findOne(id: number) {
    const found = await this.prisma.equipment.findUnique({ where: { id } });
    if (!found) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return this.toResponse(found);
  }

  async create(dto: CreateEquipmentDto) {
    try {
      const created = await this.prisma.equipment.create({ data: dto });
      return this.toResponse(created);
    } catch (error) {
      throw this.toHttpError(error);
    }
  }

  async update(id: number, dto: UpdateEquipmentDto) {
    const existing = await this.prisma.equipment.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    const mergedStatus = dto.status ?? existing.status;
    const mergedPricePerDay =
      dto.pricePerDay ?? existing.pricePerDay.toNumber();
    if (mergedStatus === 'repair' && mergedPricePerDay !== 0) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'pricePerDay',
            message: 'อุปกรณ์ที่กำลังซ่อม (repair) ต้องตั้งราคาเช่าเป็น 0 เท่านั้น',
          },
        ],
      });
    }

    try {
      const updated = await this.prisma.equipment.update({
        where: { id },
        data: dto,
      });
      return this.toResponse(updated);
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  async borrow(id: number) {
    const result = await this.prisma.equipment.updateMany({
      where: { id, stock: { gt: 0 } },
      data: { stock: { decrement: 1 } },
    });

    if (result.count === 0) {
      const existing = await this.prisma.equipment.findUnique({ where: { id } });
      if (!existing) {
        throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
      }
      throw new BadRequestException({
        statusCode: 400,
        message: 'ไม่สามารถยืมอุปกรณ์ได้',
        errors: [
          {
            field: 'stock',
            message: 'อุปกรณ์หมดสต็อกแล้ว (stock เป็น 0)',
          },
        ],
      });
    }

    const updated = await this.prisma.equipment.findUnique({ where: { id } });
    if (!updated) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return this.toResponse(updated);
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.equipment.delete({ where: { id } });
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  private toResponse(item: Equipment) {
    return { ...item, pricePerDay: item.pricePerDay.toNumber() };
  }

  private toHttpError(error: unknown, id?: number): unknown {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
      return error;
    }

    if (error.code === 'P2025' && id !== undefined) {
      return new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    if (error.code === 'P2002') {
      return new ConflictException({
        statusCode: 409,
        message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
        errors: [{ field: 'assetCode', message: 'assetCode นี้ถูกใช้ไปแล้ว' }],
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
