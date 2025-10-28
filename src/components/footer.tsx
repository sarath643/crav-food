'use client';

import Link from 'next/link';
import { UtensilsCrossed, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Press', href: '#' },
    ],
    support: [
      { label: 'Help Center', href: '#' },
      { label: 'Safety', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Privacy Policy', href: '#' },
    ],
    contact: [
      { icon: Phone, label: '+91 9292929292' },
      { icon: Mail, label: 'support@cravfood.com' },
      { icon: MapPin, label: '123 Food Street, KL 680001' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className='bg-gray-900 text-gray-300'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {/* Brand Section */}
          <div className='space-y-4'>
            <Link href='/' className='flex items-center gap-2 group'>
              <div className='bg-orange-500 p-2 rounded-xl transition-transform duration-300 group-hover:scale-110'>
                <UtensilsCrossed className='w-6 h-6 text-white' />
              </div>
              <span className='text-2xl font-bold text-white'>
                Crav<span className='text-orange-500'>food</span>
              </span>
            </Link>
            <p className='text-sm text-gray-400'>
              Delicious food delivered to your doorstep. Fast, fresh, and always satisfying your
              cravings.
            </p>
            <div className='flex gap-3'>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className='bg-gray-800 p-2 rounded-xl hover:bg-orange-500 transition-colors duration-300'>
                  <social.icon className='w-5 h-5' />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className='text-white font-semibold mb-4'>Company</h3>
            <ul className='space-y-2'>
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className='text-sm hover:text-orange-500 transition-colors duration-300'>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className='text-white font-semibold mb-4'>Support</h3>
            <ul className='space-y-2'>
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className='text-sm hover:text-orange-500 transition-colors duration-300'>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className='text-white font-semibold mb-4'>Contact Us</h3>
            <ul className='space-y-3'>
              {footerLinks.contact.map((item) => (
                <li key={item.label} className='flex items-start gap-2'>
                  <item.icon className='w-5 h-5 text-orange-500 shrink-0 mt-0.5' />
                  <span className='text-sm'>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='mt-12 pt-8 border-t border-gray-800'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
            <p className='text-sm text-gray-400'>© {currentYear} Cravfood. All rights reserved.</p>
            <div className='flex gap-6 text-sm'>
              <Link href='#' className='hover:text-orange-500 transition-colors'>
                Privacy
              </Link>
              <Link href='#' className='hover:text-orange-500 transition-colors'>
                Terms
              </Link>
              <Link href='#' className='hover:text-orange-500 transition-colors'>
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
