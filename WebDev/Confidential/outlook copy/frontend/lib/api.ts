import axios, { AxiosInstance } from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export function createApiClient(getToken: () => Promise<string>): AxiosInstance {
  const client = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
  });

  client.interceptors.request.use(async (config) => {
    const token = await getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return client;
}

export interface User {
  id: string;
  displayName: string;
  mail: string | null;
  userPrincipalName: string;
}

export interface MailFolder {
  id: string;
  displayName: string;
  parentFolderId: string;
  childFolderCount: number;
  unreadItemCount: number;
  totalItemCount: number;
}

export interface Message {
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
  isDraft?: boolean;
  conversationId?: string;
}

export interface OutlookCategory {
  displayName: string;
  color: string;
}

export interface Attachment {
  id: string;
  name: string;
  contentType: string;
  size: number;
}
