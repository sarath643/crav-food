'use client';

import { FoodItem } from '@/lib/mockData';
import { useCart } from '@/context/CartContext';
import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import Image from 'next/image';

interface FoodCardProps {
  item: FoodItem;
  index?: number;
}

export function FoodCard({ item, index = 0 }: FoodCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className='group relative overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105'>
      {/* Image Container */}
      <div className='relative h-48 w-full overflow-hidden'>
        <Image
          src={item.image}
          alt={item.name}
          fill
          className='object-cover transition-transform duration-300 group-hover:scale-110'
          sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
        />
        {item.featured && (
          <Badge className='absolute top-3 left-3 bg-orange-500 text-white hover:bg-orange-600'>
            Featured
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className='p-4 space-y-3'>
        {/* Title & Category */}
        <div>
          <h3 className='text-lg font-semibold text-gray-900 line-clamp-1'>{item.name}</h3>
          <p className='text-sm text-gray-500'>{item.restaurant}</p>
        </div>

        {/* Description */}
        <p className='text-sm text-gray-600 line-clamp-2'>{item.description}</p>

        {/* Rating & Category */}
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-1'>
            <Star className='w-4 h-4 fill-orange-500 text-orange-500' />
            <span className='text-sm font-medium text-gray-900'>{item.rating}</span>
          </div>
          <Badge variant='outline' className='text-xs'>
            {item.category}
          </Badge>
        </div>

        {/* Price & Add to Cart */}
        <div className='flex items-center justify-between pt-2'>
          <span className='text-2xl font-bold text-orange-500'>₹{item.price.toFixed(2)}</span>
          <Button
            onClick={handleAddToCart}
            size='sm'
            className='bg-orange-500 hover:bg-orange-600 text-white rounded-xl gap-2'>
            <ShoppingCart className='w-4 h-4' />
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
