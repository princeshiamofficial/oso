'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export const products = [
  {
    id: 'classic',
    title: 'CLASSIC APRON',
    price: '$22.50',
    rating: 5,
    image: '/apron.png',
    filter: 'none',
  },
  {
    id: 'kitchen',
    title: 'TISSUE HOLDER',
    price: '$18.99',
    rating: 5,
    image: '/tissue-holder.png',
    filter: 'none',
  },
  {
    id: 'billfold',
    title: 'BILL FOLD',
    price: '$28.00',
    rating: 5,
    image: '/bill-fold.png',
    filter: 'none',
  },
  {
    id: 'nfcmenu',
    title: 'NFC MENU',
    price: '$12.50',
    rating: 5,
    image: '/nfc-menu.png',
    filter: 'none',
  },
];

const ProductShowcase = ({ onProductSelect }: { onProductSelect: (product: any) => void }) => {
  return (
    <section id="products" className="relative bg-[#FFFFFF] pt-[3%] pb-0">
      {/* Container with rounded top */}
      <div 
        className="relative mx-6 lg:mx-16 rounded-t-[40px] lg:rounded-t-[80px] overflow-hidden pt-10 lg:pt-14 pb-8 lg:pb-12 px-8 lg:px-16 shadow-2xl"
        style={{ 
          background: 'linear-gradient(135deg, #1A1A1A 0%, #000000 100%)',
        }}
      >
        {/* Sunburst background effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
          {/* Central White Glow */}
          <div className="absolute w-[90%] h-[90%] rounded-full bg-white opacity-40 blur-[120px]" />
          
          <div className="absolute w-[200%] h-[200%] opacity-20">
            {[...Array(24)].map((_, i) => (
              <div 
                key={i}
                className="absolute top-1/2 left-1/2 w-full h-[15%] bg-white origin-left"
                style={{ 
                  transform: `translate(0, -50%) rotate(${i * 15}deg)`,
                  clipPath: 'polygon(0 45%, 100% 0, 100% 100%, 0 55%)'
                }}
              />
            ))}
          </div>
        </div>

        {/* Decorative elements - Starbursts */}
        <div className="absolute top-10 left-10 text-yellow-400 opacity-60">
           <div className="relative w-12 h-12">
              <div className="absolute inset-0 rotate-45 bg-current rounded-sm scale-[0.2] blur-[1px]" />
              {[...Array(8)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute top-1/2 left-1/2 w-8 h-1 bg-current origin-left rounded-full"
                  style={{ transform: `translate(0, -50%) rotate(${i * 45}deg) translateX(4px)` }}
                />
              ))}
           </div>
        </div>


        {/* Cards Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-[1400px] mx-auto">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="flex items-center"
            >
              <div className="relative flex items-center w-full">
                {/* Product Image (Floating) */}
                <div className={`absolute ${idx >= 3 ? '-left-4 lg:-left-6' : idx >= 2 ? '-left-2 lg:-left-4' : '-left-4 lg:-left-6'} z-20 ${idx === 2 ? 'w-[4.25rem] lg:w-[5.7rem]' : 'w-24 lg:w-32'} drop-shadow-2xl hover:scale-110 transition-transform duration-300`}>
                  <Image
                    src={product.image}
                    alt={product.title}
                    width={200}
                    height={280}
                    className="object-contain"
                    style={{ filter: product.filter }}
                  />
                </div>

                {/* Info Card */}
                <div className="bg-white rounded-2xl lg:rounded-3xl pl-16 lg:pl-24 pr-4 py-3 lg:py-4 w-full shadow-xl">
                  <h3 className="font-black text-[#1A1A1A] text-[12px] lg:text-[14px] uppercase tracking-tight mb-1">
                    {product.title}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} fill="#FFB800" stroke="none" />
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-1">
                    <span className="font-black text-[#1A1A1A] text-[14px] lg:text-[16px]">
                      {product.price}
                    </span>
                    <button 
                      onClick={() => {
                        onProductSelect(product);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-[#E31B23] text-white text-[8px] lg:text-[10px] font-black px-3 lg:px-4 py-1.5 rounded-full hover:bg-[#B01018] transition-colors uppercase tracking-widest"
                    >
                      VIEW DETAILS
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Decorative starburst moved inside as requested */}
        <div className="absolute top-[80%] -translate-y-1/2 right-4 text-[#FFB800] opacity-40 z-0">
           <div className="relative w-20 h-20">
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute top-1/2 left-1/2 w-12 h-1.5 bg-current origin-left rounded-full"
                  style={{ transform: `translate(0, -50%) rotate(${i * 30}deg) translateX(6px)` }}
                />
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
