import { Injectable, NotFoundException } from '@nestjs/common';
import { Order } from '../entities/order.entity';

@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private id = 1;

  create(dto) {
    const order = { id: this.id++, ...dto };
    this.orders.push(order);
    return order;
  }

  findAll() {
    return this.orders;
  }

  findOne(id: number) {
    const order = this.orders.find(o => o.id === id);
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  update(id: number, dto) {
    const order = this.findOne(id);
    Object.assign(order, dto);
    return order;
  }

  delete(id: number) {
    const order = this.findOne(id);
    this.orders = this.orders.filter(o => o.id !== id);
    return order;
  }
}
