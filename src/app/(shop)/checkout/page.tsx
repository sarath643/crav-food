'use client';

import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, CreditCard, MapPin, User, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Image from 'next/image';

export default function CheckoutPage() {
  const { cart, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  });

  useEffect(() => {
    // Redirect if cart is empty
    if (cart.length === 0 && !orderSuccess) {
      router.push('/cart');
    }
  }, [cart, router, orderSuccess]);

  const subtotal = getTotalPrice();
  const deliveryFee = subtotal > 0 ? 3.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;
  const [randomOrderId] = useState(() => Math.random().toString(36).substring(2, 9).toUpperCase());

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setOrderSuccess(true);
      clearCart();
      toast.success('Order placed successfully!');

      // Redirect to home after 3 seconds
      setTimeout(() => {
        router.push('/');
      }, 3000);
    }, 2000);
  };

  if (orderSuccess) {
    return (
      <div className='min-h-screen bg-gray-50 flex items-center justify-center px-4'>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className='bg-white rounded-2xl p-12 text-center max-w-md'>
          <div className='w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6'>
            <CheckCircle2 className='w-12 h-12 text-green-500' />
          </div>
          <h2 className='text-2xl font-bold text-gray-900 mb-2'>Order Placed Successfully!</h2>
          <p className='text-gray-600 mb-6'>
            Your delicious food is on its way. You&#39;ll receive a confirmation email shortly.
          </p>
          <div className='space-y-2 text-sm text-gray-500'>
            <p>Order ID: #{randomOrderId}</p>
            <p>Estimated delivery: 25-35 minutes</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <section className='bg-white border-b border-gray-200'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>
            <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mb-2'>Checkout</h1>
            <p className='text-gray-600'>Complete your order</p>
          </motion.div>
        </div>
      </section>

      {/* Checkout Form */}
      <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <form onSubmit={handleSubmit}>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            {/* Forms Section */}
            <div className='lg:col-span-2 space-y-6'>
              {/* Delivery Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}>
                <Card className='rounded-2xl'>
                  <CardHeader>
                    <CardTitle className='flex items-center gap-2'>
                      <MapPin className='w-5 h-5 text-orange-500' />
                      Delivery Information
                    </CardTitle>
                    <CardDescription>Where should we deliver your order?</CardDescription>
                  </CardHeader>
                  <CardContent className='space-y-4'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                      <div className='space-y-2'>
                        <Label htmlFor='name'>Full Name *</Label>
                        <Input
                          id='name'
                          name='name'
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder='Sarath Surendran'
                          required
                          className='rounded-xl'
                        />
                      </div>
                      <div className='space-y-2'>
                        <Label htmlFor='phone'>Phone Number *</Label>
                        <Input
                          id='phone'
                          name='phone'
                          type='tel'
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder='+91 9876543210'
                          required
                          className='rounded-xl'
                        />
                      </div>
                    </div>
                    <div className='space-y-2'>
                      <Label htmlFor='email'>Email *</Label>
                      <Input
                        id='email'
                        name='email'
                        type='email'
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder='sarath@example.com'
                        required
                        className='rounded-xl'
                      />
                    </div>
                    <div className='space-y-2'>
                      <Label htmlFor='address'>Street Address *</Label>
                      <Input
                        id='address'
                        name='address'
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder='123 Main Street, Apt 4B'
                        required
                        className='rounded-xl'
                      />
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                      <div className='space-y-2'>
                        <Label htmlFor='city'>City *</Label>
                        <Input
                          id='city'
                          name='city'
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder='New York'
                          required
                          className='rounded-xl'
                        />
                      </div>
                      <div className='space-y-2'>
                        <Label htmlFor='zipCode'>ZIP Code *</Label>
                        <Input
                          id='zipCode'
                          name='zipCode'
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          placeholder='10001'
                          required
                          className='rounded-xl'
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Payment Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}>
                <Card className='rounded-2xl'>
                  <CardHeader>
                    <CardTitle className='flex items-center gap-2'>
                      <CreditCard className='w-5 h-5 text-orange-500' />
                      Payment Method
                    </CardTitle>
                    <CardDescription>
                      Enter your card details (Demo - no real payment)
                    </CardDescription>
                  </CardHeader>
                  <CardContent className='space-y-4'>
                    <div className='space-y-2'>
                      <Label htmlFor='cardNumber'>Card Number</Label>
                      <Input
                        id='cardNumber'
                        name='cardNumber'
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder='1234 5678 9012 3456'
                        className='rounded-xl'
                      />
                    </div>
                    <div className='grid grid-cols-2 gap-4'>
                      <div className='space-y-2'>
                        <Label htmlFor='cardExpiry'>Expiry Date</Label>
                        <Input
                          id='cardExpiry'
                          name='cardExpiry'
                          value={formData.cardExpiry}
                          onChange={handleInputChange}
                          placeholder='MM/YY'
                          className='rounded-xl'
                        />
                      </div>
                      <div className='space-y-2'>
                        <Label htmlFor='cardCvv'>CVV</Label>
                        <Input
                          id='cardCvv'
                          name='cardCvv'
                          value={formData.cardCvv}
                          onChange={handleInputChange}
                          placeholder='123'
                          maxLength={3}
                          className='rounded-xl'
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Order Summary */}
            <div className='lg:col-span-1'>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className='sticky top-24'>
                <Card className='rounded-2xl'>
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                    <CardDescription>{cart.length} items</CardDescription>
                  </CardHeader>
                  <CardContent className='space-y-4'>
                    {/* Cart Items */}
                    <div className='space-y-3 max-h-60 overflow-y-auto'>
                      {cart.map((item) => (
                        <div key={item.id} className='flex gap-3'>
                          <div className='relative w-16 h-16 shrink-0 rounded-lg overflow-hidden'>
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className='object-cover'
                              sizes='64px'
                            />
                          </div>
                          <div className='flex-1 min-w-0'>
                            <p className='font-medium text-sm text-gray-900 line-clamp-1'>
                              {item.name}
                            </p>
                            <p className='text-sm text-gray-600'>
                              Qty: {item.quantity} × ₹{item.price.toFixed(2)}
                            </p>
                          </div>
                          <p className='font-semibold text-sm text-gray-900'>
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    {/* Price Breakdown */}
                    <div className='space-y-2'>
                      <div className='flex justify-between text-sm text-gray-600'>
                        <span>Subtotal</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                      </div>
                      <div className='flex justify-between text-sm text-gray-600'>
                        <span>Delivery Fee</span>
                        <span>₹{deliveryFee.toFixed(2)}</span>
                      </div>
                      <div className='flex justify-between text-sm text-gray-600'>
                        <span>Tax</span>
                        <span>₹{tax.toFixed(2)}</span>
                      </div>
                      <Separator />
                      <div className='flex justify-between text-lg font-bold'>
                        <span>Total</span>
                        <span className='text-orange-500'>₹{total.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Place Order Button */}
                    <Button
                      type='submit'
                      size='lg'
                      disabled={isProcessing}
                      className='w-full bg-orange-500 hover:bg-orange-600 text-white rounded-2xl'>
                      {isProcessing ? (
                        <span className='flex items-center gap-2'>
                          <span className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin' />
                          Processing...
                        </span>
                      ) : (
                        'Place Order'
                      )}
                    </Button>

                    <p className='text-xs text-center text-gray-500'>
                      By placing your order, you agree to our Terms of Service and Privacy Policy
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
