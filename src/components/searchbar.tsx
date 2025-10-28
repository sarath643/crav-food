'use client';

import React from 'react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would navigate to menu with search query
    window.location.href = `/menu?search=${encodeURIComponent(searchQuery)}`;
  };
  return (
    <motion.form
      onSubmit={handleSearch}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className='max-w-2xl mx-auto'>
      <div className='relative flex gap-2'>
        <div className='relative flex-1'>
          <Search className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
          <Input
            type='text'
            placeholder='Search for food or restaurants...'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className='pl-12 h-14 rounded-2xl bg-white text-gray-900 border-0 shadow-lg focus-visible:ring-2 focus-visible:ring-yellow-300'
          />
        </div>
        <Button
          type='submit'
          size='lg'
          className='h-14 px-8 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold rounded-2xl shadow-lg'>
          Search
        </Button>
      </div>
    </motion.form>
  );
}
