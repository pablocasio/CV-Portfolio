import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/components/ThemeProvider';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'Pablo Albino Casio | Portafolio de Ingeniería de Sistemas',
  description: 'Portafolio interactivo con proyectos de redes, servidores, desarrollo web, impacto social y modelamiento académico.',
  keywords: ['Pablo Albino Casio', 'Ingeniería de Sistemas', 'Next.js', 'Redes', 'Servidores', 'Portafolio'],
  authors: [{ name: 'Pablo Albino Casio' }],
  openGraph: {
    title: 'Pablo Albino Casio | Portafolio Profesional',
    description: 'CV web modular construido con Next.js, React, Tailwind CSS y Docker.',
    type: 'website',
    images: ['/avatar.jpg']
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="bg-slate-50 font-display text-slate-950 antialiased dark:bg-slate-950 dark:text-slate-100">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
