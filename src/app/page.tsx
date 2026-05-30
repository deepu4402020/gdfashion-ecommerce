import { Suspense } from 'react';
import { getProducts, getCategories } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import { ProductGridSkeleton } from '@/components/Skeletons';
import Link from 'next/link';
import Image from 'next/image';
import { Truck, ShieldCheck, Undo2, Award } from 'lucide-react';

export const revalidate = 3600; // revalidate every hour

export default async function Home() {
  return (
    <div className="flex flex-col bg-brand-cream">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] md:h-[800px] bg-brand-dark flex flex-col justify-center overflow-hidden">
        {/* Hero Image Background with Premium Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/assets/hero_img.jpg" 
            alt="Hero Background" 
            fill 
            className="object-cover object-center opacity-40 mix-blend-luminosity" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/50"></div>
        </div>

        {/* Abstract watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none overflow-hidden z-0">
          <span className="text-[300px] font-serif font-bold text-brand-gold whitespace-nowrap">GD Fashion</span>
        </div>
        
        {/* Top Right Logo */}
        <div className="absolute top-8 right-8 md:top-12 md:right-12 z-20">
          <span className="text-2xl md:text-3xl font-serif text-white tracking-tight drop-shadow-md">
            GD <span className="text-brand-gold italic">Fashion</span>
          </span>
        </div>
        
        <div className="max-w-[1600px] mx-auto w-full px-4 sm:px-8 lg:px-12 relative z-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-brand-gold"></div>
              <span className="text-brand-gold text-sm tracking-[0.2em] font-semibold">NEW COLLECTION 2026</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-[1.1] drop-shadow-lg">
              Elegance <br />
              <span className="text-brand-gold italic">Redefined.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 font-light max-w-lg leading-relaxed drop-shadow-md">
              Discover a curated collection of premium ethnic and contemporary apparel. Where timeless tradition meets modern luxury.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/search"
                className="inline-block bg-brand-gold text-brand-dark font-bold tracking-widest text-sm px-8 py-4 hover:bg-[#d4b05a] transition-colors shadow-lg"
              >
                SHOP COLLECTION
              </Link>
              <Link 
                href="/search"
                className="inline-block bg-transparent border border-gray-400 text-white font-bold tracking-widest text-sm px-8 py-4 hover:border-brand-gold hover:text-brand-gold transition-colors"
              >
                EXPLORE LOOKBOOK
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="bg-[#1f1b19] border-t border-b border-[#332e2a]">
        <div className="max-w-[1600px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 divide-y md:divide-y-0 md:divide-x divide-[#332e2a]">
            
            <div className="flex items-start gap-4 pt-4 md:pt-0 md:px-6">
              <div className="w-12 h-12 rounded-full border border-brand-gold flex items-center justify-center shrink-0">
                <Truck className="text-brand-gold w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-serif text-lg mb-1">Free Delivery</h4>
                <p className="text-gray-400 text-xs tracking-widest uppercase">ON ORDERS ABOVE ₹2,499</p>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 md:pt-0 md:px-6">
              <div className="w-12 h-12 rounded-full border border-brand-gold flex items-center justify-center shrink-0">
                <Undo2 className="text-brand-gold w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-serif text-lg mb-1">Easy Returns</h4>
                <p className="text-gray-400 text-xs tracking-widest uppercase">HASSLE-FREE 30-DAY POLICY</p>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 md:pt-0 md:px-6">
              <div className="w-12 h-12 rounded-full border border-brand-gold flex items-center justify-center shrink-0">
                <ShieldCheck className="text-brand-gold w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-serif text-lg mb-1">Secure Payments</h4>
                <p className="text-gray-400 text-xs tracking-widest uppercase">256-BIT SSL ENCRYPTION</p>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 md:pt-0 md:px-6">
              <div className="w-12 h-12 rounded-full border border-brand-gold flex items-center justify-center shrink-0">
                <Award className="text-brand-gold w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-serif text-lg mb-1">Authentic Quality</h4>
                <p className="text-gray-400 text-xs tracking-widest uppercase">100% GENUINE PRODUCTS</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-[1600px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-20 bg-brand-cream">
        <div className="flex justify-between items-end mb-12 border-b border-gray-200 pb-6">
          <div>
            <p className="text-brand-gold text-xs tracking-[0.2em] font-semibold mb-3 uppercase">BROWSE</p>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900">
              Shop by <span className="text-brand-gold italic">Category</span>
            </h2>
            <p className="text-gray-500 mt-3 text-lg font-light">Explore our wide range of premium collections</p>
          </div>
          <Link href="/search" className="text-sm font-bold tracking-widest text-brand-gold hover:text-gray-900 transition-colors uppercase border-b-2 border-brand-gold pb-1 hidden sm:block">
            VIEW ALL CATEGORIES
          </Link>
        </div>
        <Suspense fallback={<div className="h-48 bg-gray-100 animate-pulse rounded-full w-48 mx-auto"></div>}>
          <CategoryList />
        </Suspense>
      </section>

      {/* Featured Products / New Arrivals */}
      <section className="max-w-[1600px] mx-auto w-full px-4 sm:px-8 lg:px-12 pb-20 bg-brand-cream">
        <div className="flex justify-between items-end mb-12 border-b border-gray-200 pb-6">
          <div>
            <p className="text-brand-gold text-xs tracking-[0.2em] font-semibold mb-3 uppercase">JUST LANDED</p>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900">
              New <span className="text-brand-gold italic">Arrivals</span>
            </h2>
            <p className="text-gray-500 mt-3 text-lg font-light">The latest trends for this season</p>
          </div>
          <Link href="/search" className="text-sm font-bold tracking-widest text-brand-gold hover:text-gray-900 transition-colors uppercase border-b-2 border-brand-gold pb-1">
            VIEW ALL PRODUCTS
          </Link>
        </div>
        
        <Suspense fallback={<ProductGridSkeleton count={8} />}>
          <FeaturedProducts />
        </Suspense>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-[1600px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-20 bg-[#f4ebd9]/30">
        <div className="mb-12">
          <p className="text-brand-gold text-xs tracking-[0.2em] font-semibold mb-3 uppercase">CLIENT STORIES</p>
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900">
            What Our <span className="text-brand-gold italic">Patrons Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Priya Sharma", location: "MUMBAI, MAHARASHTRA", initial: "P", review: "The Banarasi silk I ordered was exactly as described — the quality is breathtaking. GD Fashion is now my go-to for all festive occasions." },
            { name: "Ananya Reddy", location: "HYDERABAD, TELANGANA", initial: "A", review: "Ordered a lehenga for my sister's wedding — the embroidery was stunning and the delivery was on time. Exceptional service from start to finish." },
            { name: "Rohan Mehta", location: "DELHI, NCR", initial: "R", review: "The fragrance section is absolutely curated to perfection. Found Chanel Coco Noir at a brilliant price. Will definitely be ordering again very soon." }
          ].map((testimonial, i) => (
            <div key={i} className="bg-white p-8 md:p-10 shadow-sm">
              <div className="text-brand-gold text-4xl font-serif leading-none mb-4 opacity-40">"</div>
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-brand-gold text-sm">★</span>
                ))}
              </div>
              <p className="font-serif text-lg md:text-xl text-gray-800 italic mb-8 leading-relaxed">
                {testimonial.review}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#f4ebd9] text-brand-gold border border-brand-gold/30 flex items-center justify-center font-serif text-xl">
                  {testimonial.initial}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-gray-500 tracking-widest uppercase mt-1">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

async function CategoryList() {
  const categories = await getCategories();
  const displayCategories = categories.slice(0, 6);
  
  const categoryImages = [
    "/assets/beauty_cat.png",
    "/assets/frag_cat.png",
    "/assets/furniture.png",
    "/assets/image.png",
    "/assets/image2.png",
    "/assets/image copy.png"
  ];
  
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-6 gap-y-12">
      {displayCategories.map((category, index) => (
        <Link 
          key={category} 
          href={`/search?category=${encodeURIComponent(category)}`}
          className="group flex flex-col items-center gap-6"
        >
          <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border border-[#e6dfd1] p-2 bg-brand-cream group-hover:border-brand-gold transition-colors duration-500">
            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image 
                src={categoryImages[index] || "/assets/image.png"} 
                alt={category}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-serif font-medium text-gray-900 capitalize mb-1 group-hover:text-brand-gold transition-colors">
              {category.replace('-', ' ')}
            </h3>
            <p className="text-xs text-gray-400 tracking-widest uppercase">
              {Math.floor(Math.random() * 200 + 50)} PRODUCTS
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

async function FeaturedProducts() {
  const data = await getProducts({ limit: 8 });
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
      {data.products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
