import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';


const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Toufiq - Web Developer Portfolio',
  description:
    'Passionate Web Developer specializing in Next.js, React, FastAPI, Docker, and modern cyber-glass aesthetics.',
  keywords: [
    'Web Developer',
    'Portfolio',
    'Next.js',
    'React',
    'Full Stack',
    'Tailwind CSS',
    'Hevin',
  ],
  authors: [{ name: 'Toufiq' }],
  openGraph: {
    title: 'Toufiq - Web Developer Portfolio',
    description:
      'Explore featured projects, skills, and full stack web architecture by Hevin.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body 
      // className="bg-white text-slate-900 dark:bg-[#05070d] dark:text-slate-100 font-sans antialiased overflow-x-hidden min-h-screen">
      className="bg-white dark:bg-[#010409]">
  <ThemeProvider>
    {children}
  </ThemeProvider>

      </body>
    </html>
  );
}