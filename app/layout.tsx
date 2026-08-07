import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/demo-auth';

export const metadata: Metadata = {
  title: 'AI-Powered Road Damage Detection & Smart Road Maintenance System',
  description: 'An intelligent road maintenance platform using Computer Vision & AI to detect road damage, assess severity, prioritize repairs, and empower smart cities.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-navy-950 text-slate-100 min-h-screen flex flex-col selection:bg-cyan-500 selection:text-slate-950">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
