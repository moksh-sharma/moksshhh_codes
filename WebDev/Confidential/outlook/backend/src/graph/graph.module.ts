import { Module } from '@nestjs/common';
import { GraphService } from './graph.service';
import { TokenModule } from '../token/token.module';

@Module({
  imports: [TokenModule],
  providers: [GraphService],
  exports: [GraphService],
})
export class GraphModule {}
