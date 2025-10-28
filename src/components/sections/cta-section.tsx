'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '../ui/button';

export default function CTASection() {
  return (
    <section className='py-20 bg-linear-to-r from-orange-500 to-orange-600 text-white'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='space-y-6'>
          <h2 className='text-3xl md:text-4xl font-bold'>Ready to Order?</h2>
          <p className='text-xl text-orange-100'>
            Join thousands of satisfied customers enjoying delicious food delivered fast
          </p>
          <Link href='/menu'>
            <Button
              size='lg'
              className='bg-white text-orange-500 hover:bg-orange-50 rounded-2xl px-8 text-lg h-14'>
              Order Now
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
