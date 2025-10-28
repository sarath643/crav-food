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
import { Checkbox } from '@/components/ui/checkbox';
import {
  UtensilsCrossed,
  Mail,
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function RegisterPage() {
  const { register, user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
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

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      return false;
    }

    if (formData.name.length < 2) {
      setError('Name must be at least 2 characters');
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    if (!agreedToTerms) {
      setError('Please agree to the Terms and Privacy Policy');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const success = await register(formData.email, formData.password, formData.name);

      if (success) {
        toast.success('Account created successfully!', {
          description: 'Welcome to Cravfood! You can now start ordering.',
          icon: <CheckCircle2 className='w-5 h-5' />,
        });
        router.push('/');
      } else {
        setError('Registration failed. Please try again.');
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

        {/* Register Card */}
        <Card className='rounded-2xl shadow-xl border-0'>
          <CardHeader className='space-y-1 pb-6'>
            <CardTitle className='text-2xl font-bold text-center'>Create Account</CardTitle>
            <CardDescription className='text-center'>
              Join Cravfood and start ordering delicious food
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

              {/* Name Field */}
              <div className='space-y-2'>
                <Label htmlFor='name'>Full Name</Label>
                <div className='relative'>
                  <User className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
                  <Input
                    id='name'
                    name='name'
                    type='text'
                    placeholder='Sarath Surendran'
                    value={formData.name}
                    onChange={handleInputChange}
                    className='pl-10 h-12 rounded-xl'
                    required
                  />
                </div>
              </div>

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
                <Label htmlFor='password'>Password</Label>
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
                <p className='text-xs text-gray-500'>Must be at least 6 characters</p>
              </div>

              {/* Confirm Password Field */}
              <div className='space-y-2'>
                <Label htmlFor='confirmPassword'>Confirm Password</Label>
                <div className='relative'>
                  <Lock className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
                  <Input
                    id='confirmPassword'
                    name='confirmPassword'
                    type='password'
                    placeholder='••••••••'
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className='pl-10 h-12 rounded-xl'
                    required
                  />
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className='flex items-start space-x-3 pt-2'>
                <Checkbox
                  id='terms'
                  checked={agreedToTerms}
                  onCheckedChange={(checked: boolean) => {
                    setAgreedToTerms(checked);
                    if (error) setError('');
                  }}
                  className='mt-1'
                />
                <label
                  htmlFor='terms'
                  className='text-sm text-gray-600 leading-relaxed cursor-pointer'>
                  I agree to the{' '}
                  <Link href='#' className='text-orange-500 hover:underline font-medium'>
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href='#' className='text-orange-500 hover:underline font-medium'>
                    Privacy Policy
                  </Link>
                </label>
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
                    Creating account...
                  </span>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className='w-5 h-5' />
                  </>
                )}
              </Button>
            </form>
          </CardContent>

          <CardFooter className='flex flex-col space-y-4 pt-6 border-t'>
            {/* Login Link */}
            <p className='text-center text-sm text-gray-600'>
              Already have an account?{' '}
              <Link href='/login' className='text-orange-500 hover:text-orange-600 font-semibold'>
                Sign in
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

        {/* Security Info */}
        <div className='mt-6 p-4 bg-white rounded-xl shadow-sm'>
          <p className='text-xs text-gray-500 text-center'>
            🔒 Your information is secure and will never be shared with third parties
          </p>
        </div>
      </motion.div>
    </div>
  );
}
