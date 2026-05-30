import Link from 'next/link';
import { Product } from '@/types';

export default function ProductCard({ product }: { product: Product }) {
  const originalPrice = (product.price / (1 - product.discountPercentage / 100)).toFixed(2);
  
  // Calculate a mock star rating with partial stars or just use the rating number
  // The reference uses 3.9 out of 5 stars with outlines
  const fullStars = Math.floor(product.rating);
  
  return (
    <Link href={`/product/${product.id}`} className="group block bg-white h-full border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="relative aspect-[3/4] w-full bg-[#f4ebd9]/40 overflow-hidden flex items-center justify-center p-4">
        {/* We use img instead of Next Image to easily handle external URLs from API */}
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {product.discountPercentage > 0 && (
          <div className="absolute top-4 left-4 bg-[#26221f] text-brand-gold text-[10px] tracking-widest font-bold px-2.5 py-1 uppercase">
            {Math.round(product.discountPercentage)}% OFF
          </div>
        )}
      </div>
      
      <div className="p-5 md:p-6 flex flex-col justify-between">
        <div>
          <p className="text-gray-400 text-[10px] tracking-widest uppercase mb-2">
            {product.brand || 'GLAMOUR BEAUTY'}
          </p>
          <h3 className="font-serif text-lg text-gray-900 mb-3 line-clamp-2 leading-snug group-hover:text-brand-gold transition-colors" title={product.title}>
            {product.title}
          </h3>
          
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-brand-gold text-sm gap-0.5">
              {[...Array(5)].map((_, i) => (
                <span key={i}>{i < fullStars ? '★' : '☆'}</span>
              ))}
            </div>
            <span className="text-gray-400 text-xs">{product.rating.toFixed(1)}</span>
          </div>
        </div>

        <div className="flex items-end gap-3 mt-auto">
          <span className="text-xl font-serif font-medium text-gray-900">${product.price.toFixed(2)}</span>
          {product.discountPercentage > 0 && (
            <span className="text-sm text-gray-400 line-through mb-0.5">${originalPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
