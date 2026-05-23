import { Injectable } from '@nestjs/common';
import { Client } from '@microsoft/microsoft-graph-client';
import { TokenService } from '../token/token.service';

export interface GraphUser {
  id: string;
  displayName: string;
  mail: string | null;
  userPrincipalName: string;
}

export interface GraphMessage {
  id: string;
  subject: string;
  bodyPreview: string;
  body?: { content: string; contentType: string };
  from?: { emailAddress: { name: string; address: string } };
  toRecipients?: Array<{ emailAddress: { name: string; address: string } }>;
  ccRecipients?: Array<{ emailAddress: { name: string; address: string } }>;
  receivedDateTime: string;
  hasAttachments: boolean;
  importance?: string;
  isRead?: boolean;
  flag?: { flagStatus: string };
  categories?: string[];
  conversationId?: string;
  isDraft?: boolean;
}

export interface GraphCategory {
  displayName: string;
  color: string;
}

export interface GraphMailFolder {
  id: string;
  displayName: string;
  parentFolderId: string;
  childFolderCount: number;
  unreadItemCount: number;
  totalItemCount: number;
}

export interface GraphAttachment {
  id: string;
  name: string;
  contentType: string;
  size: number;
  '@microsoft.graph.downloadUrl'?: string;
  contentBytes?: string;
}

@Injectable()
export class GraphService {
  private client: Client | null = null;

  constructor(private readonly tokenService: TokenService) { }

  private async getClient(): Promise<Client> {
    const token = await this.tokenService.getAccessToken();
    return Client.init({
      authProvider: (done) => done(null, token),
    });
  }

  async getUsers(): Promise<GraphUser[]> {
    const client = await this.getClient();
    const response = await client
      .api('/users')
      .select('id,displayName,mail,userPrincipalName')
      .top(999)
      .get();

    return response.value ?? [];
  }

  async getMailFolders(userId: string): Promise<GraphMailFolder[]> {
    const client = await this.getClient();
    const response = await client
      .api(`/users/${userId}/mailFolders`)
      .select('id,displayName,parentFolderId,childFolderCount,unreadItemCount,totalItemCount')
      .top(100)
      .get();

    return response.value ?? [];
  }

  async getChildFolders(userId: string, parentFolderId: string): Promise<GraphMailFolder[]> {
    const client = await this.getClient();
    const response = await client
      .api(`/users/${userId}/mailFolders/${parentFolderId}/childFolders`)
      .select('id,displayName,parentFolderId,childFolderCount,unreadItemCount,totalItemCount')
      .top(100)
      .get();

    return response.value ?? [];
  }

  async getCategories(userId: string): Promise<GraphCategory[]> {
    const client = await this.getClient();
    const response = await client
      .api(`/users/${userId}/outlook/masterCategories`)
      .get();

    return response.value ?? [];
  }

  private readonly MESSAGE_LIST_FIELDS = 'id,subject,bodyPreview,from,toRecipients,ccRecipients,receivedDateTime,hasAttachments,importance,isRead,flag,categories,isDraft';
  private readonly MESSAGE_DETAIL_FIELDS = 'id,subject,bodyPreview,body,from,toRecipients,ccRecipients,receivedDateTime,hasAttachments,importance,isRead,flag,categories,isDraft,conversationId';

  async getFolderMessages(
    userId: string,
    folderId: string,
    top = 50,
    nextLink?: string,
    filter?: string,
  ): Promise<{ value: GraphMessage[]; nextLink?: string }> {
    const client = await this.getClient();
    if (nextLink) {
      const response = await client.api(nextLink).get();
      return { value: response.value ?? [], nextLink: response['@odata.nextLink'] };
    }
    let api = client
      .api(`/users/${userId}/mailFolders/${folderId}/messages`)
      .select(this.MESSAGE_LIST_FIELDS)
      .top(top)
      .orderby('receivedDateTime desc');
    if (filter) {
      api = api.filter(filter);
    }
    const response = await api.get();
    return { value: response.value ?? [], nextLink: response['@odata.nextLink'] };
  }

  async getMessagesByCategory(
    userId: string,
    category: string,
    top = 50,
    nextLink?: string,
  ): Promise<{ value: GraphMessage[]; nextLink?: string }> {
    const client = await this.getClient();
    if (nextLink) {
      const response = await client.api(nextLink).get();
      return { value: response.value ?? [], nextLink: response['@odata.nextLink'] };
    }
    const response = await client
      .api(`/users/${userId}/messages`)
      .select(this.MESSAGE_LIST_FIELDS)
      .filter(`categories/any(c:c eq '${category.replace(/'/g, "''")}')`)
      .top(top)
      .orderby('receivedDateTime desc')
      .get();
    return { value: response.value ?? [], nextLink: response['@odata.nextLink'] };
  }

  async getAllMessages(
    userId: string,
    top = 50,
    nextLink?: string,
    filter?: string,
  ): Promise<{ value: GraphMessage[]; nextLink?: string }> {
    const client = await this.getClient();
    if (nextLink) {
      const response = await client.api(nextLink).get();
      return { value: response.value ?? [], nextLink: response['@odata.nextLink'] };
    }
    let api = client
      .api(`/users/${userId}/messages`)
      .select(this.MESSAGE_LIST_FIELDS)
      .top(top)
      .orderby('receivedDateTime desc');
    if (filter) {
      api = api.filter(filter);
    }
    const response = await api.get();
    return { value: response.value ?? [], nextLink: response['@odata.nextLink'] };
  }

  async getInbox(
    userId: string,
    top = 50,
    nextLink?: string,
    filter?: string,
  ): Promise<{ value: GraphMessage[]; nextLink?: string }> {
    const client = await this.getClient();
    if (nextLink) {
      const response = await client.api(nextLink).get();
      return { value: response.value ?? [], nextLink: response['@odata.nextLink'] };
    }
    let api = client
      .api(`/users/${userId}/mailFolders/inbox/messages`)
      .select(this.MESSAGE_LIST_FIELDS)
      .top(top)
      .orderby('receivedDateTime desc');
    if (filter) {
      api = api.filter(filter);
    }
    const response = await api.get();
    return { value: response.value ?? [], nextLink: response['@odata.nextLink'] };
  }

  async searchMail(userId: string, query: string, top = 50, folderId?: string): Promise<GraphMessage[]> {
    const client = await this.getClient();
    const cleanQuery = query.trim().replace(/"/g, '');
    if (!cleanQuery) return [];
    const searchQuery = `"${cleanQuery}"`;
    const endpoint = folderId
      ? `/users/${userId}/mailFolders/${folderId}/messages`
      : `/users/${userId}/messages`;
    const response = await client
      .api(endpoint)
      .search(searchQuery)
      .select(this.MESSAGE_LIST_FIELDS)
      .top(top)
      .get();

    return response.value ?? [];
  }

  async getMessage(userId: string, messageId: string): Promise<GraphMessage> {
    const client = await this.getClient();
    const message = await client
      .api(`/users/${userId}/messages/${messageId}`)
      .select(this.MESSAGE_DETAIL_FIELDS)
      .get();

    return message;
  }

  async getAttachments(userId: string, messageId: string): Promise<GraphAttachment[]> {
    const client = await this.getClient();
    const response = await client
      .api(`/users/${userId}/messages/${messageId}/attachments`)
      .select('id,name,contentType,size')
      .get();

    return response.value ?? [];
  }

  async getAttachmentContent(userId: string, messageId: string, attachmentId: string): Promise<{ url: string } | { content: string; contentType: string }> {
    const client = await this.getClient();
    const attachment = await client
      .api(`/users/${userId}/messages/${messageId}/attachments/${attachmentId}`)
      .get();

    if (attachment['@microsoft.graph.downloadUrl']) {
      return { url: attachment['@microsoft.graph.downloadUrl'] };
    }
    if (attachment.contentBytes) {
      return {
        content: attachment.contentBytes,
        contentType: attachment.contentType || 'application/octet-stream',
      };
    }
    throw new Error('Attachment content not available');
  }
}
