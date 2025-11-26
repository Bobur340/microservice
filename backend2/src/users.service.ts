import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from 'entities/users.entity';

@Injectable()
export class UsersService {
  private users: User[] = [];
  private id = 1;

  create(dto) {
    const user = { id: this.id++, ...dto };
    this.users.push(user);
    return user;
  }

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find(u => u.id === id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  update(id: number, dto) {
    const user = this.findOne(id);
    Object.assign(user, dto);
    return user;
  }

  delete(id: number) {
    const user = this.findOne(id);
    this.users = this.users.filter(u => u.id !== id);
    return user;
  }
}
