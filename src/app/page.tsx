'use client';
import { useState } from 'react';
import HeroSection from '@/components/HeroSection';
import ProductShowcase from '@/components/ProductShowcase';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <main className="min-h-screen bg-white">
      <HeroSection selectedProduct={selectedProduct} />
      <ProductShowcase onProductSelect={setSelectedProduct} />
    </main>
  );
}
