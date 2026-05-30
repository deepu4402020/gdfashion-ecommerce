import { Suspense } from 'react';
import { getProducts, getCategories, getProductsByCategory, searchProducts } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import { ProductGridSkeleton } from '@/components/Skeletons';
import Link from 'next/link';

export const revalidate = 0; // Dynamic page

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function SearchPage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  
  const q = typeof searchParams.q === 'string' ? searchParams.q : '';
  const category = typeof searchParams.category === 'string' ? searchParams.category : '';
  const sort = typeof searchParams.sort === 'string' ? searchParams.sort : '';

  return (
    <div className="max-w-[1600px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-24 bg-white border p-6 rounded-lg">
            <h2 className="font-bold text-lg mb-4">Filters</h2>
            
            <div className="mb-6">
              <h3 className="font-semibold text-sm mb-3 text-gray-700 uppercase">Sort By Price</h3>
              <div className="space-y-2">
                <Link 
                  href={`/search?${new URLSearchParams({ ...(q && {q}), ...(category && {category}), sort: 'asc' }).toString()}`}
                  className={`block text-sm ${sort === 'asc' ? 'text-rose-600 font-semibold' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  Low to High
                </Link>
                <Link 
                  href={`/search?${new URLSearchParams({ ...(q && {q}), ...(category && {category}), sort: 'desc' }).toString()}`}
                  className={`block text-sm ${sort === 'desc' ? 'text-rose-600 font-semibold' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  High to Low
                </Link>
                {sort && (
                  <Link 
                    href={`/search?${new URLSearchParams({ ...(q && {q}), ...(category && {category}) }).toString()}`}
                    className="block text-sm text-gray-400 hover:text-gray-600 mt-2"
                  >
                    Clear Sort
                  </Link>
                )}
              </div>
            </div>

            <Suspense fallback={<div className="h-40 bg-gray-100 animate-pulse rounded"></div>}>
              <CategoryFilters currentCategory={category} currentQ={q} currentSort={sort} />
            </Suspense>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">
              {q ? `Search results for "${q}"` : category ? `${category.replace('-', ' ')}` : 'All Products'}
            </h1>
          </div>
          
          <Suspense fallback={<ProductGridSkeleton count={12} />} key={`${q}-${category}-${sort}`}>
            <SearchResults q={q} category={category} sort={sort} />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

async function CategoryFilters({ currentCategory, currentQ, currentSort }: { currentCategory: string, currentQ: string, currentSort: string }) {
  const categories = await getCategories();
  
  return (
    <div>
      <h3 className="font-semibold text-sm mb-3 text-gray-700 uppercase">Categories</h3>
      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        <Link 
          href={`/search?${new URLSearchParams({ ...(currentQ && {q: currentQ}), ...(currentSort && {sort: currentSort}) }).toString()}`}
          className={`block text-sm ${!currentCategory ? 'text-rose-600 font-semibold' : 'text-gray-600 hover:text-gray-900'}`}
        >
          All Categories
        </Link>
        {categories.map((c) => (
          <Link 
            key={c}
            href={`/search?${new URLSearchParams({ ...(currentQ && {q: currentQ}), category: c, ...(currentSort && {sort: currentSort}) }).toString()}`}
            className={`block text-sm capitalize ${currentCategory === c ? 'text-rose-600 font-semibold' : 'text-gray-600 hover:text-gray-900'}`}
          >
            {c.replace('-', ' ')}
          </Link>
        ))}
      </div>
    </div>
  );
}

async function SearchResults({ q, category, sort }: { q: string, category: string, sort: string }) {
  let data;
  
  if (q) {
    data = await searchProducts(q, { limit: 100 }); // dummy API pagination is limit/skip, simplify to fetch 100
  } else if (category) {
    data = await getProductsByCategory(category, { limit: 100 });
  } else {
    data = await getProducts({ limit: 100 });
  }

  let products = data.products;

  // Client-side like sorting since API sort might be limited based on version
  if (sort === 'asc') {
    products.sort((a, b) => a.price - b.price);
  } else if (sort === 'desc') {
    products.sort((a, b) => b.price - a.price);
  }

  if (products.length === 0) {
    return (
      <div className="py-20 text-center border rounded-lg bg-gray-50">
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
        <p className="text-gray-500 mb-6">We couldn't find any products matching your current filters.</p>
        <Link href="/search" className="bg-rose-600 text-white px-6 py-2 rounded-md hover:bg-rose-700">
          Clear Filters
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-4 text-sm text-gray-500">
        Showing {products.length} products
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
