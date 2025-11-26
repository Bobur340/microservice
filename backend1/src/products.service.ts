import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from '../entities/product.entity';
import { CreateProductDto } from '../dto/create-product.dto';
import { UpdateProductDto } from 'dto/update-product.dto';

@Injectable()
export class ProductsService {
  private products: Product[] = [];
  private id = 1;

  create(dto: CreateProductDto) {
    const product: Product = {
      id: this.id++,
      ...dto,
    };
    this.products.push(product);
    return product;
  }

  findAll() {
    return this.products;
  }

  findOne(id: number) {
    const product = this.products.find(p => p.id === id);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  update(id: number, dto: UpdateProductDto) {
    const product = this.findOne(id);
    Object.assign(product, dto);
    return product;
  }

  delete(id: number) {
    const product = this.findOne(id);
    this.products = this.products.filter(p => p.id !== id);
    return product;
  }
}
