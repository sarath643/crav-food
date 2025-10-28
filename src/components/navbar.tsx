'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, User, Menu, X, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const pathname = usePathname();
  const { getTotalItems } = useCart();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalItems = getTotalItems();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/menu', label: 'Menu' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className='sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          {/* Mobile Menu Button */}
          <Button
            variant='ghost'
            size='icon'
            className='md:hidden rounded-xl'
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
          </Button>

          {/* Logo */}
          <Link href='/' className='flex items-center gap-2 group'>
            <div className='bg-orange-500 p-2 rounded-xl transition-transform duration-300 group-hover:scale-110'>
              <UtensilsCrossed className='w-6 h-6 text-white' />
            </div>
            <span className='text-2xl font-bold text-gray-900'>
              Crav<span className='text-orange-500'>food</span>
            </span>
          </Link>

          <Link href='/cart' className='md:hidden'>
            <Button variant='ghost' size='icon' className='relative rounded-xl hover:bg-orange-50'>
              <ShoppingCart className='w-5 h-5' />
              {totalItems > 0 && (
                <Badge className='absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-orange-500 text-white text-xs'>
                  {totalItems}
                </Badge>
              )}
            </Button>
          </Link>

          {/* Desktop Navigation */}
          <div className='hidden md:flex items-center gap-8'>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative font-medium transition-colors duration-300 ${
                  isActive(link.href) ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'
                }`}>
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId='navbar-indicator'
                    className='absolute -bottom-[21px] left-0 right-0 h-0.5 bg-orange-500'
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className='hidden md:flex items-center gap-4'>
            <Link href='/cart'>
              <Button
                variant='ghost'
                size='icon'
                className='relative rounded-xl hover:bg-orange-50'>
                <ShoppingCart className='w-5 h-5' />
                {totalItems > 0 && (
                  <Badge className='absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-orange-500 text-white text-xs'>
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </Link>

            {user ? (
              <div className='flex items-center gap-3'>
                <span className='text-sm text-gray-600'>Hi, {user.name}</span>
                <Button onClick={logout} variant='outline' size='sm' className='rounded-xl'>
                  Logout
                </Button>
              </div>
            ) : (
              <Link href='/login'>
                <Button
                  size='sm'
                  className='bg-orange-500 hover:bg-orange-600 text-white rounded-xl gap-2'>
                  <User className='w-4 h-4' />
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className='md:hidden border-t border-gray-200 bg-white'>
            <div className='px-4 py-4 space-y-3'>
              {user && <p className='px-4 py-2 text-base text-gray-600'>Hi, {user.name}</p>}

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2 px-4 rounded-xl font-medium transition-colors ${
                    isActive(link.href)
                      ? 'bg-orange-50 text-orange-500'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}>
                  {link.label}
                </Link>
              ))}

              <Link
                href='/cart'
                onClick={() => setMobileMenuOpen(false)}
                className='flex items-center justify-between py-2 px-4 rounded-xl font-medium text-gray-600 hover:bg-gray-50'>
                <span>Cart</span>
                {totalItems > 0 && <Badge className='bg-orange-500 text-white'>{totalItems}</Badge>}
              </Link>

              <div className='pt-3 border-t border-gray-200'>
                {user ? (
                  <div className=''>
                    <Button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      variant='outline'
                      className='w-full rounded-xl'>
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Link href='/login' onClick={() => setMobileMenuOpen(false)}>
                    <Button className='w-full bg-orange-500 hover:bg-orange-600 text-white rounded-xl gap-2'>
                      <User className='w-4 h-4' />
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
