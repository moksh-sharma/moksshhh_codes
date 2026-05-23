import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { GraphModule } from '../graph/graph.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [GraphModule, AuthModule],
  controllers: [UsersController],
})
export class UsersModule {}
