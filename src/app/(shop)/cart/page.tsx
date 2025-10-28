'use client';

import { useCart } from '@/context/CartContext';
import { CartItem } from '@/components/cart-item';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function CartPage() {
  const { cart, getTotalPrice, getTotalItems } = useCart();

  const subtotal = getTotalPrice();
  const deliveryFee = subtotal > 500 ? 0 : 50;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + deliveryFee + tax;

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <section className='bg-white border-b border-gray-200'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>
            <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mb-2'>Your Cart</h1>
            <p className='text-gray-600'>
              {getTotalItems() === 0
                ? 'Your cart is empty'
                : `${getTotalItems()} ${getTotalItems() === 1 ? 'item' : 'items'} in your cart`}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cart Content */}
      <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        {cart.length === 0 ? (
          // Empty Cart State
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className='bg-white rounded-2xl p-12 text-center max-w-md mx-auto'>
            <div className='w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6'>
              <ShoppingBag className='w-12 h-12 text-orange-500' />
            </div>
            <h2 className='text-2xl font-bold text-gray-900 mb-2'>Your cart is empty</h2>
            <p className='text-gray-600 mb-8'>Add some delicious items to get started!</p>
            <Link href='/menu'>
              <Button
                size='lg'
                className='bg-orange-500 hover:bg-orange-600 text-white rounded-2xl px-8'>
                Browse Menu
              </Button>
            </Link>
          </motion.div>
        ) : (
          // Cart with Items
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            {/* Cart Items */}
            <div className='lg:col-span-2 space-y-4'>
              <AnimatePresence mode='popLayout'>
                {cart.map((item, index) => (
                  <CartItem key={item.id} item={item} index={index} />
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className='lg:col-span-1'>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className='bg-white rounded-2xl p-6 shadow-md sticky top-24'>
                <h2 className='text-xl font-bold text-gray-900 mb-6'>Order Summary</h2>

                <div className='space-y-4'>
                  {/* Subtotal */}
                  <div className='flex justify-between text-gray-600'>
                    <span>Subtotal</span>
                    <span className='font-medium'>₹{subtotal.toFixed(2)}</span>
                  </div>

                  {/* Delivery Fee */}
                  <div className='flex justify-between text-gray-600'>
                    <span>Delivery Fee</span>
                    <span className='font-medium'>₹{deliveryFee.toFixed(2)}</span>
                  </div>

                  {/* Tax */}
                  <div className='flex justify-between text-gray-600'>
                    <span>Tax (8%)</span>
                    <span className='font-medium'>₹{tax.toFixed(2)}</span>
                  </div>

                  <Separator />

                  {/* Total */}
                  <div className='flex justify-between text-lg font-bold text-gray-900'>
                    <span>Total</span>
                    <span className='text-orange-500'>₹{total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Link href='/checkout'>
                  <Button
                    size='lg'
                    className='w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl gap-2'>
                    Proceed to Checkout
                    <ArrowRight className='w-5 h-5' />
                  </Button>
                </Link>

                {/* Continue Shopping */}
                <Link href='/menu'>
                  <Button variant='outline' size='lg' className='w-full mt-3 rounded-2xl'>
                    Continue Shopping
                  </Button>
                </Link>

                {/* Delivery Info */}
                <div className='mt-6 p-4 bg-orange-50 rounded-xl'>
                  <p className='text-sm text-gray-600'>
                    <span className='font-semibold text-orange-600'>Free delivery</span> on orders
                    over ₹500!
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
