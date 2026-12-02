import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { PrismaService } from '../prisma.service.js';
import { PaginationDto } from '../common/dtos/pagination.dto.js';
import { getPaginationMeta } from '../common/helpers/pagination.helper.js';
import { validateUpdateData } from '../common/helpers/validate-update.helper.js';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}
  async create(createProductDto: CreateProductDto) {
    const product = await this.prisma.product.create({
      data: createProductDto,
    });
    return product;
  }

  async findAll(paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const total = await this.prisma.product.count({
      where: { available: true },
    });

    return {
      data: await this.prisma.product.findMany({
        take: limit,
        skip: (page - 1) * limit,
        where: { available: true },
      }),
      meta: getPaginationMeta(paginationDto, total),
    };
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findFirst({
      where: { id, available: true },
    });
    if (!product) {
      throw new RpcException({
        status: 404,
        message: `producto with id "${id}" not found`,
      });
    }
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const { id: __, ...data } = updateProductDto;
    validateUpdateData(updateProductDto);
    await this.findOne(id);
    return this.prisma.product.update({
      where: { id },
      data: data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    //soft delete

    const product = this.prisma.product.update({
      where: { id },
      data: {
        available: false,
      },
    });

    return {
      ...product,
    };

    /* return this.prisma.product.delete({
      where: { id },
    });*/
  }

  async validateProducts(ids: number[]) {
    ids = Array.from(new Set(ids));
    const products = await this.prisma.product.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });

    if (products.length !== ids.length) {
      throw new RpcException({
        status: HttpStatus.BAD_REQUEST,
        message: 'Some products were not found',
      });
    }
    return products;
  }
}
