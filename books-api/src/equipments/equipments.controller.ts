import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  HttpCode,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateEquipmentSchema,
  EquipmentIdSchema,
  UpdateEquipmentSchema,
  QueryEquipmentsSchema,
  SearchEquipmentsSchema,
  type CreateEquipmentDto,
  type EquipmentIdDto,
  type UpdateEquipmentDto,
  type QueryEquipmentsDto,
  type SearchEquipmentsDto,
} from './schemas/equipment.schema.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryEquipmentsSchema))
    query: QueryEquipmentsDto,
  ) {
    return this.equipmentsService.findAll(
      query.category,
      query.status,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  async search(
    @Query(new ZodValidationPipe(SearchEquipmentsSchema))
    query: SearchEquipmentsDto,
  ) {
    return { data: await this.equipmentsService.search(query.q) };
  }

  @Get(':id')
  findOne(
    @Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto,
  ) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(CreateEquipmentSchema))
    dto: CreateEquipmentDto,
  ) {
    return this.equipmentsService.create(dto);
  }

  @Post(':id/borrow')
  @HttpCode(200)
  borrow(
    @Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto,
  ) {
    return this.equipmentsService.borrow(id);
  }

  @Patch(':id')
  update(
    @Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto,
    @Body(new ZodValidationPipe(UpdateEquipmentSchema))
    dto: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(
    @Param(new ZodValidationPipe(EquipmentIdSchema)) { id }: EquipmentIdDto,
  ): Promise<void> {
    await this.equipmentsService.remove(id);
  }
}
