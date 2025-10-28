'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '../ui/button';

export default function CTASection() {
  return (
    <section className='relative py-20 text-white bg-linear-to-r from-orange-500 to-orange-600 overflow-hidden'>
      {/* 🔹 Background image (splash food) */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-20 sm:opacity-25 md:opacity-30"></div>

      {/* 🔹 linear overlay for better contrast */}
      <div className='absolute inset-0 bg-linear-to-br from-orange-600/10 via-orange-500/20 to-orange-700/10 mix-blend-multiply'></div>

      {/* 🔹 Content */}
      <div className='relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10'>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='space-y-6'>
          <h2 className='text-3xl md:text-4xl font-bold'>Ready to Order?</h2>
          <p className='text-lg md:text-xl text-orange-100 max-w-2xl mx-auto'>
            Join thousands of satisfied customers enjoying delicious food delivered fast.
          </p>
          <Link href='/menu'>
            <Button
              size='lg'
              className='bg-white text-orange-600 hover:bg-orange-50 rounded-2xl px-8 text-lg h-14 shadow-md hover:shadow-lg transition-all duration-200'>
              Order Now
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
