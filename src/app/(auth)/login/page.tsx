'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { UtensilsCrossed, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function LoginPage() {
  const { login, user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setIsLoading(false);
      return;
    }

    try {
      const success = await login(formData.email, formData.password);

      if (success) {
        toast.success('Welcome back!');
        router.push('/');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-linear-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center px-4 py-12'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='w-full max-w-md'>
        {/* Logo */}
        <Link href='/' className='flex items-center justify-center gap-2 mb-8 group'>
          <div className='bg-orange-500 p-3 rounded-2xl transition-transform duration-300 group-hover:scale-110'>
            <UtensilsCrossed className='w-8 h-8 text-white' />
          </div>
          <span className='text-3xl font-bold text-gray-900'>
            Crav<span className='text-orange-500'>food</span>
          </span>
        </Link>

        {/* Login Card */}
        <Card className='rounded-2xl shadow-xl border-0'>
          <CardHeader className='space-y-1 pb-6'>
            <CardTitle className='text-2xl font-bold text-center'>Welcome Back</CardTitle>
            <CardDescription className='text-center'>
              Sign in to your account to continue ordering
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className='space-y-4'>
              {/* Error Alert */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}>
                  <Alert variant='destructive' className='rounded-xl'>
                    <AlertCircle className='h-4 w-4' />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                </motion.div>
              )}

              {/* Email Field */}
              <div className='space-y-2'>
                <Label htmlFor='email'>Email</Label>
                <div className='relative'>
                  <Mail className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
                  <Input
                    id='email'
                    name='email'
                    type='email'
                    placeholder='you@example.com'
                    value={formData.email}
                    onChange={handleInputChange}
                    className='pl-10 h-12 rounded-xl'
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className='space-y-2'>
                <div className='flex items-center justify-between'>
                  <Label htmlFor='password'>Password</Label>
                  <Link
                    href='#'
                    className='text-sm text-orange-500 hover:text-orange-600 font-medium'>
                    Forgot?
                  </Link>
                </div>
                <div className='relative'>
                  <Lock className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
                  <Input
                    id='password'
                    name='password'
                    type='password'
                    placeholder='••••••••'
                    value={formData.password}
                    onChange={handleInputChange}
                    className='pl-10 h-12 rounded-xl'
                    required
                  />
                </div>
              </div>

              {/* Demo Credentials Info */}
              <div className='bg-orange-50 border border-orange-200 rounded-xl p-3'>
                <p className='text-sm text-orange-800'>
                  <span className='font-semibold'>Demo:</span> Use any email and password (min 6
                  chars)
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type='submit'
                size='lg'
                disabled={isLoading}
                className='w-full h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold gap-2'>
                {isLoading ? (
                  <span className='flex items-center gap-2'>
                    <span className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin' />
                    Signing in...
                  </span>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className='w-5 h-5' />
                  </>
                )}
              </Button>
            </form>
          </CardContent>

          <CardFooter className='flex flex-col space-y-4 pt-6 border-t'>
            {/* Register Link */}
            <p className='text-center text-sm text-gray-600'>
              Don&#39;t have an account?{' '}
              <Link
                href='/register'
                className='text-orange-500 hover:text-orange-600 font-semibold'>
                Create one
              </Link>
            </p>

            {/* Back to Home */}
            <Link href='/' className='w-full'>
              <Button variant='outline' className='w-full rounded-xl'>
                Back to Home
              </Button>
            </Link>
          </CardFooter>
        </Card>

        {/* Additional Info */}
        <p className='text-center text-sm text-gray-500 mt-6'>
          By signing in, you agree to our{' '}
          <Link href='#' className='text-orange-500 hover:underline'>
            Terms
          </Link>{' '}
          and{' '}
          <Link href='#' className='text-orange-500 hover:underline'>
            Privacy Policy
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
