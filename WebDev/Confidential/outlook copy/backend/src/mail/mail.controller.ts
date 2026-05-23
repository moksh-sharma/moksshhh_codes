import {
  Controller,
  Get,
  Param,
  Query,
  UseGuards,
  ParseIntPipe,
  DefaultValuePipe,
} from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { GraphService } from '../graph/graph.service';
import { AuthGuard } from '../auth/auth.guard';
@Controller('mail')
@UseGuards(ThrottlerGuard, AuthGuard)
export class MailController {
  constructor(private readonly graphService: GraphService) { }

  private buildDateFilter(startDate?: string, endDate?: string): string | undefined {
    const parts: string[] = [];
    if (startDate) parts.push(`receivedDateTime ge ${startDate}T00:00:00Z`);
    if (endDate) parts.push(`receivedDateTime le ${endDate}T23:59:59Z`);
    return parts.length ? parts.join(' and ') : undefined;
  }

  @Get(':userId/folders')
  async getMailFolders(@Param('userId') userId: string) {
    const folders = await this.graphService.getMailFolders(userId);
    return { value: folders };
  }

  @Get(':userId/folders/:folderId/childFolders')
  async getChildFolders(
    @Param('userId') userId: string,
    @Param('folderId') folderId: string,
  ) {
    try {
      const folders = await this.graphService.getChildFolders(userId, folderId);
      return { value: folders };
    } catch {
      return { value: [] };
    }
  }

  @Get(':userId/categories')
  async getCategories(@Param('userId') userId: string) {
    try {
      const categories = await this.graphService.getCategories(userId);
      return { value: categories };
    } catch {
      // MailboxSettings.Read permission may not be granted — return empty gracefully
      return { value: [] };
    }
  }

  @Get(':userId/folders/:folderId/messages')
  async getFolderMessages(
    @Param('userId') userId: string,
    @Param('folderId') folderId: string,
    @Query('top', new DefaultValuePipe(50), ParseIntPipe) top: number,
    @Query('nextLink') nextLink?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filter = this.buildDateFilter(startDate, endDate);
    return this.graphService.getFolderMessages(userId, folderId, top, nextLink, filter);
  }

  @Get(':userId/messages/category/:category')
  async getMessagesByCategory(
    @Param('userId') userId: string,
    @Param('category') category: string,
    @Query('top', new DefaultValuePipe(50), ParseIntPipe) top: number,
    @Query('nextLink') nextLink?: string,
  ) {
    return this.graphService.getMessagesByCategory(userId, category, top, nextLink);
  }

  @Get(':userId/messages')
  async getAllMessages(
    @Param('userId') userId: string,
    @Query('top', new DefaultValuePipe(50), ParseIntPipe) top: number,
    @Query('nextLink') nextLink?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filter = this.buildDateFilter(startDate, endDate);
    return this.graphService.getAllMessages(userId, top, nextLink, filter);
  }

  @Get(':userId/inbox')
  async getInbox(
    @Param('userId') userId: string,
    @Query('top', new DefaultValuePipe(50), ParseIntPipe) top: number,
    @Query('nextLink') nextLink?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filter = this.buildDateFilter(startDate, endDate);
    return this.graphService.getInbox(userId, top, nextLink, filter);
  }

  @Get(':userId/search')
  async searchMail(
    @Param('userId') userId: string,
    @Query('q') q: string | undefined,
    @Query('top', new DefaultValuePipe(50), ParseIntPipe) top: number,
    @Query('folderId') folderId?: string,
  ) {
    if (!q?.trim()) {
      return { value: [] };
    }
    const messages = await this.graphService.searchMail(userId, q.trim(), top, folderId);
    return { value: messages };
  }

  @Get(':userId/message/:messageId')
  async getMessage(
    @Param('userId') userId: string,
    @Param('messageId') messageId: string,
  ) {
    return this.graphService.getMessage(userId, messageId);
  }

  @Get(':userId/message/:messageId/attachments')
  async getAttachments(
    @Param('userId') userId: string,
    @Param('messageId') messageId: string,
  ) {
    const attachments = await this.graphService.getAttachments(userId, messageId);
    return { attachments };
  }

  @Get(':userId/message/:messageId/attachment/:attachmentId')
  async getAttachmentContent(
    @Param('userId') userId: string,
    @Param('messageId') messageId: string,
    @Param('attachmentId') attachmentId: string,
  ) {
    return this.graphService.getAttachmentContent(userId, messageId, attachmentId);
  }
}
