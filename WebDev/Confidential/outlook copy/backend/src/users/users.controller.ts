import { Controller, Get, UseGuards } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { GraphService } from '../graph/graph.service';
import { AuthGuard } from '../auth/auth.guard';

@Controller('users')
@UseGuards(ThrottlerGuard, AuthGuard)
export class UsersController {
  constructor(private readonly graphService: GraphService) {}

  @Get()
  async getUsers() {
    const users = await this.graphService.getUsers();
    return { users };
  }
}
