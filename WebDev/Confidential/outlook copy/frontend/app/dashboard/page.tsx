'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useIsAuthenticated } from '@/lib/msal';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';

export default function DashboardPage() {
  const isAuthenticated = useIsAuthenticated();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 overflow-x-hidden">
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 z-30 bg-slate-950/40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <Sidebar isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <div className="flex-1 flex flex-col">
        <Header onMenuClick={() => setMobileMenuOpen(true)} />
        <main className="flex-1 p-4 sm:p-6">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6">
            Dashboard
          </h1>
          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/users"
              className="block p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-600 transition-colors"
            >
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                View Users
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                List all tenant users and access their inboxes
              </p>
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
