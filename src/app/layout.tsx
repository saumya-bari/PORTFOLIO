import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { ClickSparkProvider } from '@/components/click-spark';

export const metadata: Metadata = {
  title: 'SAUMYA SOPAN BARI | AI & Cybersecurity Portfolio',
  description: 'Portfolio of SAUMYA SOPAN BARI, an Integrated M.Tech in Artificial Intelligence student with a passion for Cybersecurity and Networking.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <ClickSparkProvider>{children}</ClickSparkProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
