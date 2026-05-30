import { getProduct } from '@/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Truck, ShieldCheck, Undo2, Heart } from 'lucide-react';
import AddToCartSection from './AddToCartSection';

export const revalidate = 3600;

export default async function ProductPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const product = await getProduct(params.id);
  
  const originalPrice = (product.price / (1 - product.discountPercentage / 100)).toFixed(2);
  const fullStars = Math.floor(product.rating);

  return (
    <div className="bg-brand-cream min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-4">
          <nav className="text-xs text-gray-500 uppercase tracking-widest flex items-center gap-2">
            <Link href="/" className="hover:text-brand-gold transition-colors">Home</Link>
            <span>/</span>
            <Link href={`/search?category=${product.category}`} className="hover:text-brand-gold transition-colors">
              {product.category.replace('-', ' ')}
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">{product.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 aspect-[4/5] relative flex items-center justify-center p-8 group overflow-hidden">
              <img 
                src={product.images[0] || product.thumbnail} 
                alt={product.title}
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
              />
              {product.discountPercentage > 0 && (
                <div className="absolute top-6 left-6 bg-[#26221f] text-brand-gold text-xs tracking-widest font-bold px-3 py-1.5 uppercase">
                  {Math.round(product.discountPercentage)}% OFF
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.slice(0, 4).map((img, i) => (
                  <div key={i} className="bg-white border border-gray-200 aspect-square p-2 cursor-pointer hover:border-brand-gold transition-colors">
                    <img src={img} alt={`${product.title} view ${i+1}`} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <p className="text-brand-gold text-xs tracking-[0.2em] font-bold mb-3 uppercase">
              {product.brand || product.category}
            </p>
            
            <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4 leading-tight">
              {product.title}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-brand-gold text-sm gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>{i < fullStars ? '★' : '☆'}</span>
                ))}
              </div>
              <span className="text-gray-500 text-sm">{product.rating} Rating</span>
              <span className="text-gray-300">|</span>
              <span className="text-gray-500 text-sm">
                {product.stock > 0 ? (
                  <span className="text-green-600">In Stock ({product.stock})</span>
                ) : (
                  <span className="text-red-500">Out of Stock</span>
                )}
              </span>
            </div>

            <div className="flex items-end gap-4 mb-8">
              <span className="text-3xl font-serif text-gray-900">${product.price.toFixed(2)}</span>
              {product.discountPercentage > 0 && (
                <span className="text-lg text-gray-400 line-through mb-1">${originalPrice}</span>
              )}
            </div>

            <div className="prose prose-sm text-gray-600 mb-8 font-light leading-relaxed">
              <p>{product.description}</p>
            </div>

            {/* Interactive Client Component for Cart/Buy */}
            <AddToCartSection product={product} />

            <div className="mt-12 pt-8 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-brand-gold" />
                <span className="text-xs uppercase tracking-widest text-gray-700 font-semibold">Free Shipping</span>
              </div>
              <div className="flex items-center gap-3">
                <Undo2 className="w-5 h-5 text-brand-gold" />
                <span className="text-xs uppercase tracking-widest text-gray-700 font-semibold">Easy Returns</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-gold" />
                <span className="text-xs uppercase tracking-widest text-gray-700 font-semibold">Genuine</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
