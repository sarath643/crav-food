'use client';

import { mockFoodItems, FoodItem } from '@/lib/mockData';
import { FoodCard } from '@/components/food-card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';
type CategoryFilter = 'all' | FoodItem['category'];

export default function MenuPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const categories: CategoryFilter[] = [
    'all',
    'Pizza',
    'Burger',
    'Sushi',
    'Dessert',
    'Drinks',
    'Salad',
  ];
  useEffect(() => {
    const query = searchParams.get('search');
    if (query) {
      // defer state update safely
      queueMicrotask(() => {
        setSearchQuery(query);
      });

      // ✅ Clean up the URL (remove query param)
      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
    }
  }, [searchParams]);

  const filteredAndSortedItems = useMemo(() => {
    let items = [...mockFoodItems];

    // Filter by search query
    if (searchQuery) {
      console.log('====================================');
      console.log(searchQuery, 'searchQuery');
      console.log('====================================');

      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.restaurant.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (category !== 'all') {
      items = items.filter((item) => item.category === category);
    }

    // Sort items
    switch (sortBy) {
      case 'price-asc':
        items.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        items.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        items.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
        items.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return 0;
        });
        break;
    }

    return items;
  }, [searchQuery, sortBy, category]);

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <section className='bg-white border-b border-gray-200'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>
            <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mb-2'>Our Menu</h1>
            <p className='text-gray-600'>Discover delicious dishes from top-rated restaurants</p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className='bg-white border-b border-gray-200 sticky top-16 z-40'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4'>
          <div className='flex flex-col md:flex-row gap-4'>
            {/* Search */}
            <div className='relative flex-1'>
              <Search className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
              <Input
                type='text'
                placeholder='Search dishes, restaurants...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='pl-10 h-11 rounded-xl border-gray-300'
              />
            </div>

            {/* Category Filter */}
            <Select value={category} onValueChange={(val) => setCategory(val as CategoryFilter)}>
              <SelectTrigger className='w-full md:w-[180px] h-11 rounded-xl'>
                <SelectValue placeholder='Category' />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={(val) => setSortBy(val as SortOption)}>
              <SelectTrigger className='w-full md:w-[180px] h-11 rounded-xl'>
                <SlidersHorizontal className='w-4 h-4 mr-2' />
                <SelectValue placeholder='Sort by' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='featured'>Featured</SelectItem>
                <SelectItem value='rating'>Highest Rated</SelectItem>
                <SelectItem value='price-asc'>Price: Low to High</SelectItem>
                <SelectItem value='price-desc'>Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Results Count */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className='text-gray-600'>
          Showing{' '}
          <span className='font-semibold text-gray-900'>{filteredAndSortedItems.length}</span>{' '}
          dishes
          {category !== 'all' && (
            <span>
              {' '}
              in <span className='font-semibold text-orange-500'>{category}</span>
            </span>
          )}
        </motion.p>
      </div>

      {/* Food Grid */}
      <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16'>
        {filteredAndSortedItems.length > 0 ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
            {filteredAndSortedItems.map((item, index) => (
              <FoodCard key={item.id} item={item} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className='text-center py-16'>
            <div className='bg-white rounded-2xl p-12 max-w-md mx-auto'>
              <div className='w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4'>
                <Search className='w-10 h-10 text-gray-400' />
              </div>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>No dishes found</h3>
              <p className='text-gray-600 mb-6'>Try adjusting your search or filters</p>
              <Button
                onClick={() => {
                  setSearchQuery('');
                  setCategory('all');
                  setSortBy('featured');
                }}
                variant='outline'
                className='rounded-xl'>
                Clear Filters
              </Button>
            </div>
          </motion.div>
        )}
      </section>
    </div>
  );
}
