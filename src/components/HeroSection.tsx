'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingBasket, Wind, Sparkles, Scissors } from 'lucide-react';


// ─── Feature card data ────────────────────────────────────────────────────────
const features = [
  {
    id: 'fabric',
    bgColor: '#2D6E5F',
    icon: Wind,
    label: 'BREATHABLE FABRIC',
    desc: 'High-quality cotton blend that keeps you cool during long shifts.',
  },
  {
    id: 'stain',
    bgColor: '#E05A6A',
    icon: Sparkles,
    label: 'STAIN RESISTANT',
    desc: 'Advanced nano-coating that repels oils and kitchen stains.',
  },
  {
    id: 'fit',
    bgColor: '#E88A26',
    icon: Scissors,
    label: 'MODERN FIT',
    desc: 'Tailored design for maximum mobility and professional look.',
  },
];


// ─── Main HeroSection ─────────────────────────────────────────────────────────
const HeroSection = ({ selectedProduct }: { selectedProduct: any }) => {
  const [qty, setQty] = useState(1);

  // Use the selected product or fallback to default
  const title = selectedProduct?.title || 'Premium Custom Chef Dress';
  const price = selectedProduct?.price || '$45.00';
  const image = selectedProduct?.image || '/chef-dress.png';

  return (
    <section
      className="relative overflow-hidden min-h-auto"
      style={{ background: '#FFFFFF' }}
    >

      {/* ── Layout grid ── */}
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 pt-4 lg:pt-16 pb-10 lg:pb-32 grid grid-cols-12 gap-4 items-center">

        {/* ── LEFT: Headline + CTA ── */}
        <motion.div
          className="col-span-12 lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1 relative z-10"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h1
            className="font-black text-[#1A1A1A] uppercase whitespace-pre-line"
            style={{
              fontSize: 'clamp(22px, 2.6vw, 44px)',
              fontFamily: "'Inter', 'Arial Black', sans-serif",
              letterSpacing: '-0.01em',
              lineHeight: 1.05,
            }}
          >
            {title}
          </h1>

          <p
            className="text-[#555555] leading-relaxed"
            style={{ fontSize: 14, maxWidth: 320 }}
          >
            Professional grade culinary apparel designed for comfort, 
            style, and durability in the busiest kitchens.
          </p>

          <div className="flex flex-row items-center gap-4 lg:gap-6 flex-wrap lg:flex-nowrap">
            {/* Order Now button */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                // You can add order logic here
                console.log('Order placed for quantity:', qty);
              }}
              className="flex items-center gap-3 bg-[#1A1A1A] text-white rounded-full px-6 py-3.5 font-black tracking-widest uppercase"
              style={{ fontSize: 13 }}
            >
              <span className="flex items-center justify-center bg-[#FFB800] rounded-full w-8 h-8 flex-shrink-0">
                <ShoppingBasket size={16} className="text-black" strokeWidth={2.5} />
              </span>
              <div className="flex items-center gap-3">
                <span>ORDER NOW</span>
                <span className="w-px h-4 bg-white/20" />
                <span className="text-[#FFB800]">{price}</span>
              </div>
            </motion.button>

            {/* Quantity selector */}
            {/* 
            <div className="flex items-center gap-4 text-[#1A1A1A]">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-md hover:scale-105 transition-transform font-black text-xl pb-1"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span
                className="w-10 h-10 flex items-center justify-center rounded-full border border-black font-black"
                style={{ fontSize: 16 }}
              >
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-md hover:scale-105 transition-transform font-black text-xl"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            */}
          </div>
        </motion.div>

        {/* ── CENTER: Product image + badges ── */}
        <motion.div
          className="col-span-12 lg:col-span-5 relative flex items-center justify-center order-1 lg:order-2"
          style={{ minHeight: 'unset' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
        >
          {/* Chef dress image */}
          <Image
            key={image}
            src={image}
            alt={title}
            width={1200}
            height={1600}
            className="object-contain drop-shadow-2xl scale-[0.97] lg:scale-[1.75] translate-y-4 lg:translate-y-20"
            priority
            style={{ 
              width: 'auto', 
              height: 'auto'
            }}
          />

        </motion.div>

        {/* ── RIGHT: Feature list ── */}
        <motion.div
          className="col-span-12 lg:col-span-3 flex flex-col gap-6 pl-0 lg:pl-6 order-3"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
        >
          {features.map((feat, idx) => (
            <motion.div
              key={feat.id}
              className="flex items-start gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + idx * 0.1 }}
            >
              {/* Circular icon */}
              <div
                className="flex-shrink-0 flex items-center justify-center rounded-full text-xl"
                style={{
                  width: 48,
                  height: 48,
                  background: feat.bgColor,
                  boxShadow: `0 4px 14px ${feat.bgColor}55`,
                }}
              >
                <feat.icon size={22} className="text-white" strokeWidth={2.5} />
              </div>

              {/* Text */}
              <div>
                <p
                  className="font-black text-[#1A1A1A] tracking-wider uppercase mb-0.5"
                  style={{ fontSize: 12 }}
                >
                  {feat.label}
                </p>
                <p className="text-[#666666] leading-snug" style={{ fontSize: 12 }}>
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
