import type {Metadata} from 'next';
import { Patrick_Hand, Poppins } from 'next/font/google';
import './globals.css';

const patrickHand = Patrick_Hand({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-patrick-hand',
});

const poppins = Poppins({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'Kanhaiya Yadav - Developer Portfolio',
  description: 'A passionate backend developer crafting robust APIs and scalable systems.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${patrickHand.variable} ${poppins.variable} scroll-smooth`}>
      <body className="bg-surface text-charcoal font-body antialiased selection:bg-peach selection:text-charcoal" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
