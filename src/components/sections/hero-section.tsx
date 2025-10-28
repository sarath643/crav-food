import React from 'react';
import SearchBar from '../searchbar';

export default function HeroSection() {
  return (
    <section
      // id='hero'
      className='relative  bg-linear-to-br from-orange-500 via-orange-600 to-orange-700 text-white overflow-hidden'>
      <div className='absolute top-0 right-0 w-full md:w-[80%] h-full overflow-hidden'>
        <video
          autoPlay
          loop
          muted
          preload='metadata' // Only load metadata initially for faster load
          poster='/poster.png' // Optional: Add a poster image
          src='/17.mp4'
          className='w-full h-full object-cover'
        />
        {/* Orange overlay on video */}
        <div className='absolute inset-0 bg-linear-to-br from-orange-500/70 via-orange-600/60 to-orange-700/70 mix-blend-multiply'></div>

        {/* Additional subtle overlay for depth */}
        <div className='absolute inset-0 bg-black/20'></div>
      </div>
      <div
        // id='hero-content'
        className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-52'>
        <div className='text-center space-y-8'>
          <h1 className='text-4xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fadeInUp'>
            Craving Something
            <br />
            <span className='text-yellow-300'>Delicious?</span>
          </h1>
          <p className='text-lg md:text-xl text-orange-100 max-w-2xl mx-auto'>
            Order from your favorite restaurants and get it delivered fast to your doorstep
          </p>

          <SearchBar />
        </div>
      </div>
    </section>
  );
}
