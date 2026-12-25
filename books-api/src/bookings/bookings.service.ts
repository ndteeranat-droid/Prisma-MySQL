import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, type Booking } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  CreateBookingDto,
  UpdateBookingDto,
} from './schemas/booking.schema.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(room?: string, date?: string, page = 1, limit = 10) {
    const where: Prisma.BookingWhereInput = {
      ...(room ? { room } : {}),
      ...(date ? { date } : {}),
    };

    return this.prisma.$transaction(async (tx) => {
      const total = await tx.booking.count({ where });
      const totalPages = Math.ceil(total / limit);
      const data =
        page > totalPages
          ? []
          : await tx.booking.findMany({
              where,
              skip: (page - 1) * limit,
              take: limit,
              orderBy: { id: 'asc' },
            });

      return {
        data,
        meta: { page, limit, total, totalPages },
      };
    });
  }

  async search(q: string) {
    const needle = q.trim().toLowerCase();
    const rows = await this.prisma.$queryRaw<Booking[]>`
      SELECT id, room, bookingCode, bookedBy, date, startHour, hours, createdAt
      FROM bookings
      WHERE LOCATE(
        CAST(${needle} AS BINARY),
        CAST(LOWER(CONCAT(bookedBy, ' ', bookingCode, ' ', room)) AS BINARY)
      ) > 0
      ORDER BY id ASC
    `;
    return rows;
  }

  async findOne(id: number) {
    const found = await this.prisma.booking.findUnique({ where: { id } });
    if (!found) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return found;
  }

  async create(dto: CreateBookingDto) {
    try {
      return await this.prisma.booking.create({ data: dto });
    } catch (error) {
      throw this.toHttpError(error);
    }
  }

  async update(id: number, dto: UpdateBookingDto) {
    const existing = await this.prisma.booking.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }

    const mergedStartHour = dto.startHour ?? existing.startHour;
    const mergedHours = dto.hours ?? existing.hours;
    if (mergedStartHour + mergedHours > 20) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'hours',
            message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
          },
        ],
      });
    }

    try {
      return await this.prisma.booking.update({ where: { id }, data: dto });
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.booking.delete({ where: { id } });
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  private toHttpError(error: unknown, id?: number): unknown {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
      return error;
    }

    if (error.code === 'P2025' && id !== undefined) {
      return new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }

    if (error.code === 'P2002') {
      return new ConflictException({
        statusCode: 409,
        message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
        errors: [
          { field: 'bookingCode', message: 'bookingCode นี้ถูกใช้ไปแล้ว' },
        ],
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
