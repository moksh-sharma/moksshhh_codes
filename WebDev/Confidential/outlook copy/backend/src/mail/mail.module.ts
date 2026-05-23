import { Module } from '@nestjs/common';
import { MailController } from './mail.controller';
import { GraphModule } from '../graph/graph.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [GraphModule, AuthModule],
  controllers: [MailController],
})
export class MailModule {}
