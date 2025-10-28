'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Clock, Shield } from 'lucide-react';

export default function FeaturedSection() {
  const features = [
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Get your food delivered in 30 minutes or less',
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Your payment information is always protected',
    },
    {
      icon: TrendingUp,
      title: 'Best Quality',
      description: 'Fresh ingredients from top-rated restaurants',
    },
  ];
  return (
    <section className='py-16 bg-white relative z-20'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className='flex flex-col items-center text-center p-6 rounded-2xl hover:bg-orange-50 transition-colors duration-300'>
              <div className='bg-orange-100 p-4 rounded-2xl mb-4'>
                <feature.icon className='w-8 h-8 text-orange-500' />
              </div>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>{feature.title}</h3>
              <p className='text-gray-600'>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
