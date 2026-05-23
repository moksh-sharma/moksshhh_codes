'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/users', label: 'Users' },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-300 flex flex-col transform transition-transform duration-200 md:static md:min-h-screen md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
    >
      <div className="p-6 border-b border-slate-700 flex items-start justify-between gap-3">
        <h1 className="text-lg font-semibold text-white truncate">
          Cache Digitech
        </h1>
        <button
          type="button"
          onClick={onClose}
          className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded border border-slate-600 text-slate-300"
          aria-label="Close navigation menu"
        >
          ✕
        </button>
      </div>
      <p className="px-6 pb-4 text-xs text-slate-400">Live Mail Viewer</p>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
