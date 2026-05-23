'use client';

import { useMsal } from '@/lib/msal';

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { instance, accounts } = useMsal();

  const handleLogout = () => {
    instance.logoutRedirect();
  };

  return (
    <header className="h-14 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-between px-4 sm:px-6">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300"
          aria-label="Open navigation menu"
        >
          ☰
        </button>
        <div className="text-sm text-slate-600 dark:text-slate-400 truncate">
          {accounts[0]?.name || accounts[0]?.username}
        </div>
      </div>
      <button
        onClick={handleLogout}
        className="px-3 sm:px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
      >
        Sign out
      </button>
    </header>
  );
}
