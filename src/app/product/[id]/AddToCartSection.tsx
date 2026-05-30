"use client";

import { useState } from 'react';
import { Heart, Minus, Plus, ShoppingCart } from 'lucide-react';
import { Product } from '@/types';

export default function AddToCartSection({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    if (quantity < product.stock) setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    alert(`Added ${quantity} of ${product.title} to cart!`);
  };

  const handleBuyNow = () => {
    alert(`Proceeding to checkout with ${quantity} of ${product.title}...`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-6">
        <span className="text-sm font-semibold uppercase tracking-widest text-gray-900">Quantity</span>
        <div className="flex items-center border border-gray-300 bg-white">
          <button 
            onClick={decreaseQuantity}
            className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-brand-gold hover:bg-gray-50 transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <div className="w-12 h-10 flex items-center justify-center text-sm font-semibold text-gray-900 border-x border-gray-300">
            {quantity}
          </div>
          <button 
            onClick={increaseQuantity}
            className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-brand-gold hover:bg-gray-50 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <button 
          onClick={handleBuyNow}
          className="flex-1 bg-brand-gold text-[#26221f] font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 hover:bg-[#d4b05a] transition-colors text-center"
        >
          Buy Now
        </button>
        <button 
          onClick={handleAddToCart}
          className="flex-1 bg-[#26221f] text-brand-gold border border-[#26221f] font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 hover:bg-[#1a1715] transition-colors text-center flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-4 h-4" /> Add to Cart
        </button>
        <button className="w-14 h-14 shrink-0 flex items-center justify-center border border-gray-300 text-gray-400 hover:text-rose-500 hover:border-rose-500 transition-colors bg-white">
          <Heart className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
