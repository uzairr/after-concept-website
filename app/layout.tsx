import type { Metadata } from 'next';
import { Inter, Space_Grotesk, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-display' });

export const metadata: Metadata = {
  title: 'After Concept | Production-ready projects for founders',
  description: 'Production-ready products for founders',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${plusJakarta.variable} font-sans bg-cream text-charcoal`}>
        {children}
      </body>
    </html>
  );
}
