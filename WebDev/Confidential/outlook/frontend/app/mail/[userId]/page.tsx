'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import { useApi } from '../../../lib/useApi';
import type { Message, MailFolder, Attachment, OutlookCategory } from '../../../lib/api';

/* ─── Outlook category preset colors ──────────────────────────── */
const CATEGORY_COLORS: Record<string, string> = {
  preset0: '#E74856', preset1: '#FF8C00', preset2: '#F7B900',
  preset3: '#AC8E00', preset4: '#00B294', preset5: '#009B8D',
  preset6: '#00BCF2', preset7: '#4E74C8', preset8: '#8764B8',
  preset9: '#CF6EA4', preset10: '#795548', preset11: '#7F7F7F',
  preset12: '#5D5A58', preset13: '#4C4A48', preset14: '#000000',
  preset15: '#750B1C', preset16: '#CA5010', preset17: '#AB620D',
  preset18: '#7D5700', preset19: '#0B6A0B', preset20: '#005B70',
  preset21: '#004E8C', preset22: '#0037DA', preset23: '#6B32A8',
  preset24: '#962C6A',
};

function getCategoryColor(color: string): string {
  return CATEGORY_COLORS[color] || '#0078D4';
}

/* ─── Folder icons ────────────────────────────────────────────── */
const FOLDER_ICONS: Record<string, string> = {
};

const FOLDER_ORDER = ['inbox', 'drafts', 'sentitems', 'outbox', 'deleteditems', 'junkemail', 'archive'];

function getFolderIcon(name: string): string {
  return FOLDER_ICONS[name.toLowerCase().replace(/\s+/g, '')] || '📁';
}

/* ─── Date helpers ────────────────────────────────────────────── */
function formatSmartDate(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const oneDay = 86400000;
  if (diff < oneDay && d.getDate() === now.getDate()) {
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.getDate() === yesterday.getDate() && d.getMonth() === yesterday.getMonth()) return 'Yesterday';
  if (diff < 7 * oneDay) return d.toLocaleDateString([], { weekday: 'short' });
  if (d.getFullYear() === now.getFullYear()) return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  return d.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatFullDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString([], {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

/* ─── Avatar ──────────────────────────────────────────────────── */
const AVATAR_COLORS = [
  '#0078D4', '#107C10', '#008272', '#5C2D91', '#CA5010',
  '#D13438', '#8764B8', '#00B7C3', '#E81123', '#498205',
];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : (name[0] || '?').toUpperCase();
}

/* ─── File helpers ────────────────────────────────────────────── */
function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1048576).toFixed(1) + ' MB';
}

function getFileIcon(contentType: string | null | undefined, name: string): string {
  const ct = contentType ?? '';
  const ext = (name ?? '').split('.').pop()?.toLowerCase() || '';
  if (ct.startsWith('image/')) return '🖼️';
  if (ct.includes('pdf') || ext === 'pdf') return '📄';
  if (ct.includes('word') || ['doc', 'docx'].includes(ext)) return '📝';
  if (ct.includes('excel') || ct.includes('spreadsheet') || ['xls', 'xlsx', 'csv'].includes(ext)) return '📊';
  if (ct.includes('powerpoint') || ct.includes('presentation') || ['ppt', 'pptx'].includes(ext)) return '📊';
  if (ct.includes('zip') || ct.includes('compressed') || ['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) return '📦';
  if (ct.startsWith('video/')) return '🎬';
  if (ct.startsWith('audio/')) return '🎵';
  if (ct.startsWith('text/') || ['txt', 'log', 'md'].includes(ext)) return '📃';
  return '📎';
}

/* ─── Date filter presets ─────────────────────────────────────── */
type DatePreset = 'all' | 'today' | 'yesterday' | 'this-week' | 'last-week' | 'this-month' | 'last-month' | 'custom';

interface DateRange { startDate?: string; endDate?: string }

function getDateRange(preset: DatePreset): DateRange {
  const now = new Date();
  const fmt = (d: Date) => d.toISOString().split('T')[0];
  switch (preset) {
    case 'today': return { startDate: fmt(now), endDate: fmt(now) };
    case 'yesterday': {
      const y = new Date(now); y.setDate(y.getDate() - 1);
      return { startDate: fmt(y), endDate: fmt(y) };
    }
    case 'this-week': {
      const start = new Date(now); start.setDate(start.getDate() - start.getDay());
      return { startDate: fmt(start), endDate: fmt(now) };
    }
    case 'last-week': {
      const end = new Date(now); end.setDate(end.getDate() - end.getDay() - 1);
      const start = new Date(end); start.setDate(start.getDate() - 6);
      return { startDate: fmt(start), endDate: fmt(end) };
    }
    case 'this-month': {
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      return { startDate: fmt(start), endDate: fmt(now) };
    }
    case 'last-month': {
      const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const end = new Date(now.getFullYear(), now.getMonth(), 0);
      return { startDate: fmt(start), endDate: fmt(end) };
    }
    default: return {};
  }
}

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════ */

export default function MailPage() {
  const { userId } = useParams<{ userId: string }>();
  const router = useRouter();
  const apiClient = useApi();

  /* ─── State ─────────────────────────────────────────────────── */
  const [folders, setFolders] = useState<MailFolder[]>([]);
  const [childFolders, setChildFolders] = useState<Record<string, MailFolder[]>>({});
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [categories, setCategories] = useState<OutlookCategory[]>([]);
  const [activeFolder, setActiveFolder] = useState<string | null>(null);
  const [activeFolderName, setActiveFolderName] = useState<string>('Inbox');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isAllMail, setIsAllMail] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [fullMessage, setFullMessage] = useState<Message | null>(null);
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messageLoading, setMessageLoading] = useState(false);
  const [attachmentLoading, setAttachmentLoading] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [nextLink, setNextLink] = useState<string | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);

  const [folderPaneCollapsed, setFolderPaneCollapsed] = useState(false);
  const [showCategoriesSection, setShowCategoriesSection] = useState(true);
  const [showReadingPane, setShowReadingPane] = useState(true);
  const [mobileFoldersOpen, setMobileFoldersOpen] = useState(false);
  const [mobileReadingOpen, setMobileReadingOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [datePreset, setDatePreset] = useState<DatePreset>('all');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [showDateFilter, setShowDateFilter] = useState(false);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const messageListRef = useRef<HTMLDivElement>(null);
  const selectedIndex = useMemo(
    () => messages.findIndex(m => m.id === selectedMessage?.id),
    [messages, selectedMessage]
  );

  /* ─── Computed date range ───────────────────────────────────── */
  const effectiveDateRange = useMemo((): DateRange => {
    if (datePreset === 'custom') {
      return { startDate: customStartDate || undefined, endDate: customEndDate || undefined };
    }
    return getDateRange(datePreset);
  }, [datePreset, customStartDate, customEndDate]);

  /* ─── Filtered messages (unread toggle) ─────────────────────── */
  const displayMessages = useMemo(() => {
    if (!showUnreadOnly) return messages;
    return messages.filter(m => m.isRead === false);
  }, [messages, showUnreadOnly]);

  /* ─── Load folders & categories ─────────────────────────────── */
  const loadFoldersAndCategories = useCallback(async () => {
    if (!apiClient) return;
    setLoading(true);
    try {
      const [foldersRes, categoriesRes] = await Promise.all([
        apiClient.get(`/mail/${userId}/folders`),
        apiClient.get(`/mail/${userId}/categories`).catch(() => ({ data: { value: [] } })),
      ]);
      const folderList: MailFolder[] = foldersRes.data.value || [];
      folderList.sort((a, b) => {
        const ai = FOLDER_ORDER.indexOf(a.displayName.toLowerCase().replace(/\s+/g, ''));
        const bi = FOLDER_ORDER.indexOf(b.displayName.toLowerCase().replace(/\s+/g, ''));
        if (ai !== -1 && bi !== -1) return ai - bi;
        if (ai !== -1) return -1;
        if (bi !== -1) return 1;
        return a.displayName.localeCompare(b.displayName);
      });
      setFolders(folderList);
      setCategories(categoriesRes.data.value || []);

      const inbox = folderList.find(f => f.displayName.toLowerCase() === 'inbox');
      if (inbox && !activeFolder && !isAllMail && !activeCategory) {
        setActiveFolder(inbox.id);
        setActiveFolderName('Inbox');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load folders');
    } finally {
      setLoading(false);
    }
  }, [apiClient, userId, activeFolder, isAllMail, activeCategory]);

  useEffect(() => { loadFoldersAndCategories(); }, [loadFoldersAndCategories]);

  /* ─── Load child folders ────────────────────────────────────── */
  const loadChildFolders = useCallback(async (parentId: string) => {
    if (!apiClient || childFolders[parentId]) return;
    try {
      const res = await apiClient.get(`/mail/${userId}/folders/${parentId}/childFolders`);
      setChildFolders(prev => ({ ...prev, [parentId]: res.data.value || [] }));
    } catch { /* ignore */ }
  }, [apiClient, userId, childFolders]);

  /* ─── Load messages ─────────────────────────────────────────── */
  const loadMessages = useCallback(async (reset = true) => {
    if (!apiClient) return;
    if (reset) {
      setMessagesLoading(true);
      setMessages([]);
      setNextLink(null);
      setSelectedMessage(null);
      setFullMessage(null);
      setAttachments([]);
    }
    try {
      let data: { value: Message[]; nextLink?: string };
      const params: Record<string, string> = {};
      if (effectiveDateRange.startDate) params.startDate = effectiveDateRange.startDate;
      if (effectiveDateRange.endDate) params.endDate = effectiveDateRange.endDate;

      if (activeCategory) {
        const res = await apiClient.get(`/mail/${userId}/messages/category/${encodeURIComponent(activeCategory)}`);
        data = res.data;
      } else if (isAllMail) {
        const res = await apiClient.get(`/mail/${userId}/messages`, { params });
        data = res.data;
      } else if (activeFolder) {
        const res = await apiClient.get(`/mail/${userId}/folders/${activeFolder}/messages`, { params });
        data = res.data;
      } else {
        return;
      }

      setMessages(data.value || []);
      setNextLink(data.nextLink || null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load messages');
    } finally {
      setMessagesLoading(false);
    }
  }, [apiClient, userId, activeFolder, activeCategory, isAllMail, effectiveDateRange]);

  useEffect(() => {
    if (activeFolder || isAllMail || activeCategory) loadMessages();
  }, [activeFolder, isAllMail, activeCategory, loadMessages]);

  /* ─── Load more (pagination) ────────────────────────────────── */
  const loadMore = useCallback(async () => {
    if (!apiClient || !nextLink || loadingMore) return;
    setLoadingMore(true);
    try {
      const res = await apiClient.get(`/mail/${userId}/messages`, { params: { nextLink } });
      setMessages(prev => [...prev, ...(res.data.value || [])]);
      setNextLink(res.data.nextLink || null);
    } catch { /* ignore */ } finally {
      setLoadingMore(false);
    }
  }, [apiClient, userId, nextLink, loadingMore]);

  /* ─── Search ────────────────────────────────────────────────── */
  const handleSearch = useCallback(async () => {
    if (!apiClient || !searchQuery.trim()) {
      if (!searchQuery.trim()) loadMessages();
      return;
    }
    setIsSearching(true);
    setMessagesLoading(true);
    try {
      const params: Record<string, string> = { q: searchQuery.trim() };
      if (activeFolder && !isAllMail && !activeCategory) params.folderId = activeFolder;
      const res = await apiClient.get(`/mail/${userId}/search`, { params });
      setMessages(res.data.value || []);
      setNextLink(null);
      setSelectedMessage(null);
      setFullMessage(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setMessagesLoading(false);
      setIsSearching(false);
    }
  }, [apiClient, userId, searchQuery, activeFolder, isAllMail, activeCategory, loadMessages]);

  /* ─── Select message ────────────────────────────────────────── */
  const selectMessage = useCallback(async (msg: Message) => {
    setSelectedMessage(msg);
    setShowReadingPane(true);
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches) {
      setMobileReadingOpen(true);
    }
    setMessageLoading(true);
    setAttachments([]);
    try {
      const [msgRes, attRes] = await Promise.all([
        apiClient!.get(`/mail/${userId}/message/${msg.id}`),
        msg.hasAttachments
          ? apiClient!.get(`/mail/${userId}/message/${msg.id}/attachments`)
          : Promise.resolve({ data: { attachments: [] } }),
      ]);
      setFullMessage(msgRes.data);
      setAttachments(attRes.data.attachments || []);
    } catch {
      setFullMessage(msg);
    } finally {
      setMessageLoading(false);
    }
  }, [apiClient, userId]);

  useEffect(() => {
    if (!showReadingPane) {
      setMobileReadingOpen(false);
    }
  }, [showReadingPane]);

  /* ─── Download attachment ───────────────────────────────────── */
  const downloadAttachment = useCallback(async (att: Attachment) => {
    if (!apiClient || !selectedMessage) return;
    setAttachmentLoading(att.id);
    try {
      const res = await apiClient.get(
        `/mail/${userId}/message/${selectedMessage.id}/attachment/${att.id}`
      );
      const payload = res.data as {
        url?: string;
        content?: string;
        contentBytes?: string;
        contentType?: string;
        name?: string;
      };

      if (payload.url) {
        const link = document.createElement('a');
        link.href = payload.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.download = payload.name || att.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }

      const base64Content = payload.contentBytes || payload.content;
      if (!base64Content) {
        throw new Error('Attachment content missing');
      }

      const byteCharacters = atob(base64Content);
      const byteArray = new Uint8Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteArray[i] = byteCharacters.charCodeAt(i);
      }
      const blob = new Blob([byteArray], { type: payload.contentType || att.contentType || 'application/octet-stream' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = payload.name || att.name || 'attachment';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      setError('Failed to download attachment');
    } finally {
      setAttachmentLoading(null);
    }
  }, [apiClient, userId, selectedMessage]);

  /* ─── Keyboard navigation ──────────────────────────────────── */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (displayMessages.length === 0) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = Math.min(selectedIndex + 1, displayMessages.length - 1);
        selectMessage(displayMessages[next]);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = Math.max(selectedIndex - 1, 0);
        selectMessage(displayMessages[prev]);
      } else if (e.key === 'Escape') {
        setSelectedMessage(null);
        setFullMessage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [displayMessages, selectedIndex, selectMessage]);

  /* ─── Infinite scroll ───────────────────────────────────────── */
  useEffect(() => {
    const el = messageListRef.current;
    if (!el) return;
    const handleScroll = () => {
      if (el.scrollHeight - el.scrollTop - el.clientHeight < 200 && nextLink && !loadingMore) {
        loadMore();
      }
    };
    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, [nextLink, loadingMore, loadMore]);

  /* ─── Click handlers ────────────────────────────────────────── */
  const handleFolderClick = (folder: MailFolder) => {
    setActiveFolder(folder.id);
    setActiveFolderName(folder.displayName);
    setActiveCategory(null);
    setIsAllMail(false);
    setSearchQuery('');
    setDatePreset('all');
    setShowUnreadOnly(false);
    setMobileFoldersOpen(false);
  };

  const handleAllMailClick = () => {
    setIsAllMail(true);
    setActiveFolder(null);
    setActiveCategory(null);
    setActiveFolderName('All Mail');
    setSearchQuery('');
    setDatePreset('all');
    setShowUnreadOnly(false);
    setMobileFoldersOpen(false);
  };

  const handleCategoryClick = (cat: OutlookCategory) => {
    setActiveCategory(cat.displayName);
    setActiveFolder(null);
    setIsAllMail(false);
    setActiveFolderName(`Category: ${cat.displayName}`);
    setSearchQuery('');
    setDatePreset('all');
    setShowUnreadOnly(false);
    setMobileFoldersOpen(false);
  };

  const toggleFolderExpand = async (folder: MailFolder) => {
    const newExp = new Set(expandedFolders);
    if (newExp.has(folder.id)) {
      newExp.delete(folder.id);
    } else {
      newExp.add(folder.id);
      await loadChildFolders(folder.id);
    }
    setExpandedFolders(newExp);
  };

  /* ─── Loading screen ────────────────────────────────────────── */
  if (loading) {
    return (
      <div className="outlook-loading">
        <div className="outlook-spinner" />
        <p>Loading mailbox...</p>
      </div>
    );
  }

  /* ═══════════════════════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════════════════════ */
  return (
    <div className={`outlook-container ${mobileFoldersOpen ? 'mobile-folders-open' : ''} ${mobileReadingOpen ? 'mobile-reading-open' : ''}`}>
      {error && (
        <div className="outlook-error-bar">
          <span>{error}</span>
          <button onClick={() => setError(null)}>✕</button>
        </div>
      )}

      {mobileFoldersOpen && <button className="mobile-pane-overlay" onClick={() => setMobileFoldersOpen(false)} aria-label="Close folders" />}

      {/* ── FOLDER PANE ──────────────────────────────────────────── */}
      <aside className={`folder-pane ${folderPaneCollapsed ? 'collapsed' : ''}`}>
        <div className="folder-pane-header">
          <button
            className="folder-toggle-btn"
            onClick={() => setFolderPaneCollapsed(!folderPaneCollapsed)}
            title={folderPaneCollapsed ? 'Expand' : 'Collapse'}
          >
            {folderPaneCollapsed ? '☰' : '◀'}
          </button>
          {!folderPaneCollapsed && (
            <button className="back-btn" onClick={() => router.push('/users')} title="Back to Users">
              ← Users
            </button>
          )}
        </div>

        {!folderPaneCollapsed && (
          <div className="folder-list">
            {/* All Mail */}
            <div
              className={`folder-item ${isAllMail ? 'active' : ''}`}
              onClick={handleAllMailClick}
            >
              <span className="folder-icon">📧</span>
              <span className="folder-name">All Mail</span>
            </div>

            {/* Mail Folders */}
            <div className="folder-section-label">Folders</div>
            {folders.map(folder => (
              <div key={folder.id}>
                <div
                  className={`folder-item ${activeFolder === folder.id && !isAllMail && !activeCategory ? 'active' : ''}`}
                  onClick={() => handleFolderClick(folder)}
                >
                  {folder.childFolderCount > 0 && (
                    <button
                      className="folder-expand-btn"
                      onClick={(e) => { e.stopPropagation(); toggleFolderExpand(folder); }}
                    >
                      {expandedFolders.has(folder.id) ? '▾' : '▸'}
                    </button>
                  )}
                  <span className="folder-icon">{getFolderIcon(folder.displayName)}</span>
                  <span className="folder-name">{folder.displayName}</span>
                  {folder.unreadItemCount > 0 && (
                    <span className="folder-badge">{folder.unreadItemCount}</span>
                  )}
                </div>
                {/* Child folders */}
                {expandedFolders.has(folder.id) && childFolders[folder.id]?.map(child => (
                  <div
                    key={child.id}
                    className={`folder-item child-folder ${activeFolder === child.id ? 'active' : ''}`}
                    onClick={() => handleFolderClick(child)}
                  >
                    <span className="folder-icon">{getFolderIcon(child.displayName)}</span>
                    <span className="folder-name">{child.displayName}</span>
                    {child.unreadItemCount > 0 && (
                      <span className="folder-badge">{child.unreadItemCount}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}

            {/* Categories */}
            {categories.length > 0 && (
              <>
                <div
                  className="folder-section-label clickable"
                  onClick={() => setShowCategoriesSection(!showCategoriesSection)}
                >
                  {showCategoriesSection ? '▾' : '▸'} Categories
                </div>
                {showCategoriesSection && categories.map(cat => (
                  <div
                    key={cat.displayName}
                    className={`folder-item category-item ${activeCategory === cat.displayName ? 'active' : ''}`}
                    onClick={() => handleCategoryClick(cat)}
                  >
                    <span className="category-dot" style={{ backgroundColor: getCategoryColor(cat.color) }} />
                    <span className="folder-name">{cat.displayName}</span>
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </aside>

      {/* ── MESSAGE LIST PANE ────────────────────────────────────── */}
      <section className="message-list-pane">
        {/* Header */}
        <div className="message-list-header">
          <div className="message-list-title-wrap">
            <button className="mobile-pane-btn" onClick={() => setMobileFoldersOpen(true)} aria-label="Open folders">
              ☰
            </button>
            <h2 className="message-list-title">{activeFolderName}</h2>
          </div>
          <div className="message-list-actions">
            <button
              className={`filter-btn ${showUnreadOnly ? 'active' : ''}`}
              onClick={() => setShowUnreadOnly(!showUnreadOnly)}
              title="Show unread only"
            >
              ● Unread
            </button>
            <button
              className={`filter-btn ${showDateFilter ? 'active' : ''}`}
              onClick={() => setShowDateFilter(!showDateFilter)}
              title="Date filter"
            >
              📅 Filter
            </button>
            <button
              className="filter-btn"
              onClick={() => setShowReadingPane(!showReadingPane)}
              title="Toggle reading pane"
            >
              {showReadingPane ? '⬛' : '◻️'}
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder={`Search ${activeFolderName.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => { setSearchQuery(''); loadMessages(); }}>
              ✕
            </button>
          )}
          <button className="search-btn" onClick={handleSearch} disabled={isSearching}>
            {isSearching ? '...' : '🔍'}
          </button>
        </div>

        {/* Date filter dropdown */}
        {showDateFilter && (
          <div className="date-filter-bar">
            <select
              className="date-select"
              value={datePreset}
              onChange={(e) => {
                setDatePreset(e.target.value as DatePreset);
                if (e.target.value !== 'custom') { setCustomStartDate(''); setCustomEndDate(''); }
              }}
            >
              <option value="all">All time</option>
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="this-week">This week</option>
              <option value="last-week">Last week</option>
              <option value="this-month">This month</option>
              <option value="last-month">Last month</option>
              <option value="custom">Custom range...</option>
            </select>
            {datePreset === 'custom' && (
              <div className="custom-date-range">
                <input type="date" className="date-input" value={customStartDate} onChange={(e) => setCustomStartDate(e.target.value)} />
                <span className="date-range-sep">to</span>
                <input type="date" className="date-input" value={customEndDate} onChange={(e) => setCustomEndDate(e.target.value)} />
              </div>
            )}
            {datePreset !== 'all' && (
              <button className="date-clear-btn" onClick={() => setDatePreset('all')}>Clear</button>
            )}
          </div>
        )}

        {/* Message count */}
        <div className="message-count-bar">
          <span>
            {displayMessages.length} message{displayMessages.length !== 1 ? 's' : ''}
            {showUnreadOnly && ' (unread)'}
            {messages.length > 0 && <> · {messages.filter(m => !m.isRead).length} unread</>}
          </span>
          {nextLink && <span className="more-available">More available</span>}
        </div>

        {/* Messages */}
        <div className="message-list-content" ref={messageListRef}>
          {messagesLoading ? (
            <div className="messages-loading">
              <div className="outlook-spinner small" />
              <p>Loading messages...</p>
            </div>
          ) : displayMessages.length === 0 ? (
            <div className="no-messages"><p>No messages found</p></div>
          ) : (
            displayMessages.map(msg => (
              <div
                key={msg.id}
                className={`message-item ${selectedMessage?.id === msg.id ? 'selected' : ''} ${!msg.isRead ? 'unread' : ''} ${msg.importance === 'high' ? 'important' : ''}`}
                onClick={() => selectMessage(msg)}
              >
                {!msg.isRead && <div className="unread-bar" />}
                <div className="message-avatar" style={{ backgroundColor: getAvatarColor(msg.from?.emailAddress?.name || 'U') }}>
                  {getInitials(msg.from?.emailAddress?.name || 'U')}
                </div>
                <div className="message-content">
                  <div className="message-top-row">
                    <span className={`message-sender ${!msg.isRead ? 'bold' : ''}`}>
                      {msg.from?.emailAddress?.name || msg.from?.emailAddress?.address || 'Unknown'}
                    </span>
                    <span className="message-date">{formatSmartDate(msg.receivedDateTime)}</span>
                  </div>
                  <div className="message-subject-row">
                    <span className={`message-subject ${!msg.isRead ? 'bold' : ''}`}>
                      {msg.subject || '(No Subject)'}
                    </span>
                    <span className="message-indicators">
                      {msg.importance === 'high' && <span className="importance-icon" title="High importance">❗</span>}
                      {msg.hasAttachments && <span className="attachment-icon" title="Has attachments">📎</span>}
                      {msg.flag?.flagStatus === 'flagged' && <span className="flag-icon" title="Flagged">🚩</span>}
                      {msg.isDraft && <span className="draft-icon" title="Draft">✏️</span>}
                    </span>
                  </div>
                  <div className="message-preview">{msg.bodyPreview?.substring(0, 120)}</div>
                  {msg.categories && msg.categories.length > 0 && (
                    <div className="message-categories">
                      {msg.categories.map(cat => {
                        const catDef = categories.find(c => c.displayName === cat);
                        return (
                          <span key={cat} className="category-pill" style={{ backgroundColor: catDef ? getCategoryColor(catDef.color) : '#666' }}>
                            {cat}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
          {loadingMore && (
            <div className="loading-more"><div className="outlook-spinner small" /></div>
          )}
          {nextLink && !loadingMore && (
            <button className="load-more-btn" onClick={loadMore}>Load more messages</button>
          )}
        </div>
      </section>

      {/* ── READING PANE ─────────────────────────────────────────── */}
      {showReadingPane && (
        <section className="reading-pane">
          <div className="mobile-reading-header">
            <button className="mobile-back-list" onClick={() => setMobileReadingOpen(false)}>
              ← Back to list
            </button>
          </div>
          {!selectedMessage ? (
            <div className="reading-pane-empty">
              <div className="empty-icon">✉️</div>
              <p>Select a message to read</p>
              <p className="empty-hint">Use ↑ ↓ arrow keys to navigate</p>
            </div>
          ) : messageLoading ? (
            <div className="reading-pane-loading"><div className="outlook-spinner" /></div>
          ) : fullMessage ? (
            <div className="reading-pane-content">
              {/* Subject & importance */}
              <div className="reading-subject-bar">
                {fullMessage.importance === 'high' && (
                  <span className="importance-badge">❗ High Importance</span>
                )}
                <h2 className="reading-subject">{fullMessage.subject || '(No Subject)'}</h2>
                {fullMessage.categories && fullMessage.categories.length > 0 && (
                  <div className="reading-categories">
                    {fullMessage.categories.map(cat => {
                      const catDef = categories.find(c => c.displayName === cat);
                      return (
                        <span key={cat} className="category-pill large" style={{ backgroundColor: catDef ? getCategoryColor(catDef.color) : '#666' }}>
                          {cat}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Sender */}
              <div className="reading-sender">
                <div className="sender-avatar" style={{ backgroundColor: getAvatarColor(fullMessage.from?.emailAddress?.name || 'U') }}>
                  {getInitials(fullMessage.from?.emailAddress?.name || 'U')}
                </div>
                <div className="sender-info">
                  <div className="sender-name">
                    {fullMessage.from?.emailAddress?.name || 'Unknown'}
                    {!selectedMessage.isRead && <span className="unread-badge">UNREAD</span>}
                  </div>
                  <div className="sender-email">{fullMessage.from?.emailAddress?.address}</div>
                </div>
                <div className="reading-date">{formatFullDate(fullMessage.receivedDateTime)}</div>
              </div>

              {/* Recipients */}
              <div className="reading-recipients">
                {fullMessage.toRecipients && fullMessage.toRecipients.length > 0 && (
                  <div className="recipient-row">
                    <span className="recipient-label">To:</span>
                    <span className="recipient-list">
                      {fullMessage.toRecipients.map((r, i) => (
                        <span key={i} className="recipient-chip">
                          {r.emailAddress.name || r.emailAddress.address}
                          {i < fullMessage.toRecipients!.length - 1 && '; '}
                        </span>
                      ))}
                    </span>
                  </div>
                )}
                {fullMessage.ccRecipients && fullMessage.ccRecipients.length > 0 && (
                  <div className="recipient-row">
                    <span className="recipient-label">Cc:</span>
                    <span className="recipient-list">
                      {fullMessage.ccRecipients.map((r, i) => (
                        <span key={i} className="recipient-chip">
                          {r.emailAddress.name || r.emailAddress.address}
                          {i < fullMessage.ccRecipients!.length - 1 && '; '}
                        </span>
                      ))}
                    </span>
                  </div>
                )}
              </div>

              {/* Status flags */}
              {(fullMessage.flag?.flagStatus === 'flagged' || fullMessage.isDraft) && (
                <div className="reading-status-bar">
                  {fullMessage.flag?.flagStatus === 'flagged' && <span className="status-badge flagged">🚩 Flagged</span>}
                  {fullMessage.isDraft && <span className="status-badge draft">✏️ Draft</span>}
                </div>
              )}

              {/* Attachments */}
              {attachments.length > 0 && (
                <div className="reading-attachments">
                  <div className="attachments-header">
                    <span className="attachments-title">📎 {attachments.length} attachment{attachments.length !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="attachments-grid">
                    {attachments.map(att => (
                      <button
                        key={att.id}
                        className="attachment-card"
                        onClick={() => downloadAttachment(att)}
                        disabled={attachmentLoading === att.id}
                        title={`Download ${att.name} (${formatFileSize(att.size)})`}
                      >
                        <span className="attachment-file-icon">{getFileIcon(att.contentType, att.name)}</span>
                        <div className="attachment-info">
                          <span className="attachment-name">{att.name}</span>
                          <span className="attachment-size">{formatFileSize(att.size)}</span>
                        </div>
                        <span className="attachment-download-icon">{attachmentLoading === att.id ? '⏳' : '⬇️'}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Email body */}
              <div className="reading-body">
                {fullMessage.body?.contentType === 'html' ? (
                  <div className="email-html-content" dangerouslySetInnerHTML={{ __html: fullMessage.body.content }} />
                ) : (
                  <pre className="email-text-content">{fullMessage.body?.content || fullMessage.bodyPreview}</pre>
                )}
              </div>
            </div>
          ) : null}
        </section>
      )}
    </div>
  );
}
