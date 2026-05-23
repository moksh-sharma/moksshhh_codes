'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMsal, useIsAuthenticated } from '@/lib/msal';

export default function LoginPage() {
  const { instance, accounts, inProgress } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated && accounts.length > 0) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, accounts, router]);

  const handleLogin = () => {
    instance.loginRedirect({
      scopes: ['User.Read', 'openid', 'profile'],
    });
  };

  if (inProgress === 'login') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-slate-600 dark:text-slate-400">Redirecting to sign in...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4">
      <div className="w-full max-w-md p-6 sm:p-8 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Cache Digitech Live Mail Viewer
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Sign in with your Microsoft 365 admin account
          </p>
        </div>
        <button
          onClick={handleLogin}
          className="w-full py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" viewBox="0 0 21 21" fill="none">
            <rect width="10" height="10" fill="#f25022" />
            <rect x="11" width="10" height="10" fill="#00a4ef" />
            <rect y="11" width="10" height="10" fill="#7fba00" />
            <rect x="11" y="11" width="10" height="10" fill="#ffb900" />
          </svg>
          Sign in with Microsoft
        </button>
      </div>
    </div>
  );
}
