import React from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/common/ProductCard';
import { ArrowRight } from 'lucide-react';
import { Category, Product } from '../types';

interface CategoryPageProps {
  categorySlug?: string;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ categorySlug }) => {
  const { categories, products, currentRoute, navigate } = useApp();

  const slug = categorySlug || currentRoute.replace('/categories/', '').split('?')[0];
  const category = categories.find((c: Category) => c.slug === slug) || categories[0];

  const categoryProducts = products.filter((p: Product) => p.category === category.name);

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-8 border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <button onClick={() => navigate('/')} className="hover:text-[#937549]">Home</button>
          <span>/</span>
          <button onClick={() => navigate('/products')} className="hover:text-[#937549]">Categories</button>
          <span>/</span>
          <span className="font-semibold text-[#1E2022]">{category.name}</span>
        </div>

        {/* HERO BANNER */}
        <div className="relative rounded-3xl overflow-hidden aspect-[21/8] min-h-[260px] bg-[#141517] border border-[#ECE9E2] shadow-xl mb-10">
          <img 
            src={category.image} 
            alt={category.name}
            className="w-full h-full object-cover opacity-75" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent p-8 sm:p-12 flex flex-col justify-center max-w-2xl text-white">
            <span className="text-xs uppercase tracking-widest text-[#C2A379] font-bold mb-1">
              Curated Architectural Division
            </span>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold mb-3">
              {category.name}
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {category.shortDescription}
            </p>
          </div>
        </div>

        {/* SUBCATEGORY PILLS */}
        <div className="flex flex-wrap gap-2 mb-8">
          {category.subcategories.map((sub, idx: number) => (
            <button
              key={idx}
              onClick={() => navigate(`/products?category=${encodeURIComponent(category.name)}`)}
              className="bg-white border border-[#ECE9E2] hover:border-[#937549] hover:bg-[#F4EFE6] text-xs font-semibold text-[#1E2022] px-4 py-2 rounded-full transition-all"
            >
              {sub.name}
            </button>
          ))}
        </div>

        {/* PRODUCTS LIST */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#1E2022]">
              Verified Materials ({categoryProducts.length})
            </h2>
            <button
              onClick={() => navigate(`/products?category=${encodeURIComponent(category.name)}`)}
              className="text-xs font-bold text-[#937549] hover:underline flex items-center gap-1"
            >
              <span>View in full catalog with filters</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categoryProducts.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
