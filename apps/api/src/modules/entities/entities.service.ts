import { Injectable, Logger, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BusinessEntity, EntityStatus } from '../../entities/business-entity.entity';
import { CreateEntityDto, UpdateEntityDto, EntityListQueryDto } from './dto/entity.dto';

@Injectable()
export class EntitiesService {
  private readonly logger = new Logger(EntitiesService.name);

  constructor(
    @InjectRepository(BusinessEntity)
    private readonly entityRepository: Repository<BusinessEntity>,
  ) {}

  async create(dto: CreateEntityDto): Promise<BusinessEntity> {
    const existing = await this.entityRepository.findOne({
      where: { industryId: dto.industryId, externalId: dto.externalId, entityType: dto.entityType },
    });
    if (existing) throw new ConflictException(`Entity ${dto.externalId} already exists`);
    const entity = this.entityRepository.create({
      industryId: dto.industryId,
      externalId: dto.externalId,
      entityType: dto.entityType,
      name: dto.name,
      description: dto.description,
      status: (dto.status || 'ACTIVE') as EntityStatus,
      metadata: dto.metadata || {},
      tags: dto.tags || [],
    });
    const saved = await this.entityRepository.save(entity);
    this.logger.log(`Entity created: ${saved.id}`);
    return saved;
  }

  async findAll(query: EntityListQueryDto) {
    const { industryId, entityType, status, search, page = 1, pageSize = 20 } = query;
    const qb = this.entityRepository.createQueryBuilder('entity');
    if (industryId) qb.andWhere('entity.industryId = :industryId', { industryId });
    if (entityType) qb.andWhere('entity.entityType = :entityType', { entityType });
    if (status) qb.andWhere('entity.status = :status', { status });
    if (search) qb.andWhere('(entity.name ILIKE :search OR entity.externalId ILIKE :search)', { search: `%${search}%` });
    qb.orderBy('entity.createdAt', 'DESC');
    const total = await qb.getCount();
    qb.skip((page - 1) * pageSize).take(pageSize);
    return { entities: await qb.getMany(), total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
  }

  async findOne(id: string): Promise<BusinessEntity> {
    const entity = await this.entityRepository.findOne({ where: { id } });
    if (!entity) throw new NotFoundException(`Entity ${id} not found`);
    return entity;
  }

  async findByExternalId(industryId: string, externalId: string, entityType: string): Promise<BusinessEntity> {
    const entity = await this.entityRepository.findOne({ where: { industryId, externalId, entityType } });
    if (!entity) throw new NotFoundException(`Entity ${externalId} not found`);
    return entity;
  }

  async update(id: string, dto: UpdateEntityDto): Promise<BusinessEntity> {
    const entity = await this.findOne(id);
    if (dto.name !== undefined) entity.name = dto.name;
    if (dto.description !== undefined) entity.description = dto.description;
    if (dto.status) entity.status = dto.status as EntityStatus;
    if (dto.metadata) entity.metadata = { ...entity.metadata, ...dto.metadata };
    if (dto.tags) entity.tags = dto.tags;
    return this.entityRepository.save(entity);
  }

  async archive(id: string): Promise<BusinessEntity> {
    const entity = await this.findOne(id);
    entity.status = 'ARCHIVED';
    return this.entityRepository.save(entity);
  }

  async activate(id: string): Promise<BusinessEntity> {
    const entity = await this.findOne(id);
    entity.status = 'ACTIVE';
    return this.entityRepository.save(entity);
  }

  async getByIndustry(industryId: string): Promise<BusinessEntity[]> {
    return this.entityRepository.find({ where: { industryId, status: 'ACTIVE' as EntityStatus }, order: { name: 'ASC' } });
  }

  async getEntityTypes(industryId: string): Promise<string[]> {
    const result = await this.entityRepository.createQueryBuilder('entity')
      .select('DISTINCT entity.entityType', 'entityType')
      .where('entity.industryId = :industryId', { industryId }).getRawMany();
    return result.map((r) => r.entityType);
  }

  async getStats(industryId: string) {
    const total = await this.entityRepository.count({ where: { industryId } });
    const byType: Record<string, number> = {};
    const byStatus: Record<string, number> = {};
    const typeStats = await this.entityRepository.createQueryBuilder('e')
      .select('e.entityType', 't').addSelect('COUNT(*)', 'c')
      .where('e.industryId = :industryId', { industryId }).groupBy('e.entityType').getRawMany();
    typeStats.forEach((r) => (byType[r.t] = parseInt(r.c)));
    const statusStats = await this.entityRepository.createQueryBuilder('e')
      .select('e.status', 's').addSelect('COUNT(*)', 'c')
      .where('e.industryId = :industryId', { industryId }).groupBy('e.status').getRawMany();
    statusStats.forEach((r) => (byStatus[r.s] = parseInt(r.c)));
    return { total, byType, byStatus };
  }

  async remove(id: string): Promise<void> {
    const entity = await this.findOne(id);
    await this.entityRepository.remove(entity);
  }
}
