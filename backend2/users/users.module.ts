// users/users.module.ts
import { Module } from '@nestjs/common';
import { UsersService } from 'src/users.service';
import { UsersController } from 'src/users.controller';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
