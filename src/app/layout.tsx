import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Toaster } from 'sonner';

import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Cravfood - Food Delivery App',
  description: 'Order delicious food delivered to your doorstep',
};

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <CartProvider>
          <AuthProvider>
            <div className='flex flex-col min-h-screen bg-gray-50'>
              <Navbar />
              <main className='flex-1'>{children}</main>
              <Footer />
            </div>
            <Toaster position='top-right' richColors />
          </AuthProvider>
        </CartProvider>
      </body>
    </html>
  );
}
