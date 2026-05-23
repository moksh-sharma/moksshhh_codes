import type { Metadata } from 'next';
import { MsalProvider } from '@/lib/msal';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cache Digitech Live Mail Viewer',
  description: 'Admin mailbox viewer for Microsoft 365',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <MsalProvider>{children}</MsalProvider>
      </body>
    </html>
  );
}
