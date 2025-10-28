'use client';

import { CartItem as CartItemType } from '@/lib/storage';
import { useCart } from '@/context/CartContext';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface CartItemProps {
  item: CartItemType;
  index?: number;
}

export function CartItem({ item, index = 0 }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrement = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    } else {
      removeFromCart(item.id);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className='flex gap-4 p-4 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300'>
      {/* Image */}
      <div className='relative w-24 h-24 shrink-0 rounded-xl overflow-hidden'>
        <Image src={item.image} alt={item.name} fill className='object-cover' sizes='96px' />
      </div>

      {/* Content */}
      <div className='flex-1 flex flex-col justify-between'>
        {/* Title & Price */}
        <div className='flex justify-between items-start'>
          <div>
            <h3 className='font-semibold text-gray-900 line-clamp-1'>{item.name}</h3>
            <p className='text-orange-500 font-bold mt-1'>₹{item.price.toFixed(2)}</p>
          </div>
          <Button
            variant='ghost'
            size='icon'
            onClick={handleRemove}
            className='text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl'>
            <Trash2 className='w-4 h-4' />
          </Button>
        </div>

        {/* Quantity Controls */}
        <div className='flex items-center gap-3'>
          <div className='flex items-center gap-2 bg-gray-100 rounded-xl p-1'>
            <Button
              variant='ghost'
              size='icon'
              onClick={handleDecrement}
              className='h-8 w-8 rounded-lg hover:bg-white'>
              <Minus className='w-4 h-4' />
            </Button>
            <span className='w-8 text-center font-semibold'>{item.quantity}</span>
            <Button
              variant='ghost'
              size='icon'
              onClick={handleIncrement}
              className='h-8 w-8 rounded-lg hover:bg-white'>
              <Plus className='w-4 h-4' />
            </Button>
          </div>
          <span className='text-sm text-gray-600 font-medium'>
            Total: ₹{(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
