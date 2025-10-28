'use client';
import { motion } from 'framer-motion';
import { FoodCard } from '@/components/food-card';
import { mockFoodItems } from '@/lib/mockData';
import Link from 'next/link';
import { Button } from '../ui/button';

export default function FeaturedItemSection() {
  const featuredItems = mockFoodItems.filter((item) => item.featured);

  return (
    <section className='py-16 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='text-center mb-12'>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>Featured Dishes</h2>
          <p className='text-gray-600 text-lg'>Handpicked favorites from top-rated restaurants</p>
        </motion.div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
          {featuredItems.map((item, index) => (
            <FoodCard key={item.id} item={item} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className='text-center'>
          <Link href='/menu'>
            <Button
              size='lg'
              className='bg-orange-500 hover:bg-orange-600 text-white rounded-2xl px-8'>
              View Full Menu
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
