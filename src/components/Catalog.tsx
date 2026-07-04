import React, { useState, useMemo } from 'react';
import { Search, Filter, HelpCircle, ArrowRight, Star, ShoppingCart, CheckCircle } from 'lucide-react';
import { Product } from '../types';

interface CatalogProps {
  products: Product[];
  onOpenInquiry: (productName: string) => void;
}

export default function Catalog({ products, onOpenInquiry }: CatalogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [maxPrice, setMaxPrice] = useState<number>(20000);
  const [showInquiryConfirmation, setShowInquiryConfirmation] = useState<string | null>(null);

  const categories = useMemo(() => {
    const list = new Set(products.map(p => p.category));
    return ['All', ...Array.from(list)];
  }, [products]);

  const brands = useMemo(() => {
    const list = new Set(products.map(p => p.brand));
    return ['All', ...Array.from(list)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            p.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesBrand = selectedBrand === 'All' || p.brand === selectedBrand;
      const matchesPrice = p.price <= maxPrice;
      return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });
  }, [products, searchTerm, selectedCategory, selectedBrand, maxPrice]);

  const handleEnquiry = (prodName: string) => {
    setShowInquiryConfirmation(prodName);
    onOpenInquiry(prodName);
    setTimeout(() => {
      setShowInquiryConfirmation(null);
    }, 4000);
  };

  return (
    <section id="products" className="relative bg-brand-bg py-24 font-sans border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase block mb-2 font-mono">IT Inventory</span>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
            Computer Accessories & Components
          </h2>
          <p className="mt-2 text-xs text-gray-500 leading-relaxed max-w-xl mx-auto">
            Browse our curated selection of high-durability keyboard equipment, low-latency mice, visual IPS displays, and storage configurations. We only source authentic parts backed by official brand support.
          </p>
          <div className="h-1 w-12 bg-cyan-500 mx-auto mt-4" />
        </div>

        {/* Filter Controls Box */}
        <div className="rounded-none border border-gray-800 bg-brand-panel p-6 mb-10 space-y-6" id="catalog-filters-box">
          
          {/* Row 1: Search & Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Search Input */}
            <div className="relative">
              <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1.5">Search Catalog</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="e.g. Logitech, SSD, NVR..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-none bg-brand-box border border-gray-800 py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>

            {/* Brand Dropdown */}
            <div>
              <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1.5">Filter by Brand</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full rounded-none bg-brand-box border border-gray-800 py-2.5 px-4 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>{b === 'All' ? 'All Brands' : b}</option>
                ))}
              </select>
            </div>

            {/* Max Price Slider */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500">Max Budget Price</label>
                <span className="text-xs font-bold text-cyan-400 font-mono">₹{maxPrice.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="25000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full accent-cyan-500 bg-brand-box rounded-none cursor-pointer h-1.5"
              />
              <div className="flex justify-between text-[9px] text-gray-600 mt-1 font-mono">
                <span>₹1,000</span>
                <span>₹12,000</span>
                <span>₹25,000+</span>
              </div>
            </div>

          </div>

          {/* Row 2: Category Filter Pills */}
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-2">Product Categories</span>
            <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-none text-xs font-semibold uppercase tracking-wider transition-all duration-200 shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-cyan-500 text-black font-bold'
                      : 'bg-brand-box text-gray-400 border border-gray-800 hover:text-white hover:bg-brand-sub'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Live Inquiry Floating Notification Toast */}
        {showInquiryConfirmation && (
          <div className="fixed top-20 right-6 z-50 rounded-none bg-brand-panel border border-cyan-400/40 p-4 shadow-2xl max-w-sm" id="toast-inquiry-success">
            <div className="flex gap-2.5">
              <CheckCircle className="h-5 w-5 text-cyan-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wide">Inquiry Scheduled</p>
                <p className="text-[10px] text-gray-300 mt-0.5">Custom details for "{showInquiryConfirmation}" was transferred to our 'Pricing & Quote Request' form below!</p>
              </div>
            </div>
          </div>
        )}

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="products-cards-grid">
          {filteredProducts.map((p) => (
            <div 
              key={p.id} 
              className="group flex flex-col justify-between rounded-none border border-gray-800 bg-brand-panel p-4 hover:border-cyan-500/20 transition-all duration-300"
            >
              {/* Image with overlay tags */}
              <div className="relative rounded-none overflow-hidden aspect-square mb-4 bg-brand-box">
                <img 
                  src={p.image} 
                  alt={p.name}
                  className="w-full h-full object-cover filter brightness-90 group-hover:scale-103 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                
                {/* Brand Tag */}
                <span className="absolute top-2 left-2 px-2 py-0.5 bg-black/85 text-[9px] font-bold text-cyan-400 uppercase tracking-wider border border-gray-800 font-mono">
                  {p.brand}
                </span>

                {/* Stock status tag */}
                <span className={`absolute top-2 right-2 px-2 py-0.5 text-[9px] font-mono font-bold uppercase ${
                  p.stock === 'In Stock' ? 'bg-green-950/90 text-green-400 border border-green-900/50' :
                  p.stock === 'Low Stock' ? 'bg-amber-950/90 text-amber-400 border border-amber-900/50' : 'bg-red-950/90 text-red-400 border border-red-900/50'
                }`}>
                  {p.stock}
                </span>
              </div>

              {/* Text content details */}
              <div className="space-y-2">
                {/* Category label */}
                <p className="text-[9px] uppercase font-mono text-gray-500 font-bold tracking-wider">{p.category}</p>
                
                {/* Name */}
                <h3 className="text-xs font-extrabold text-white group-hover:text-cyan-400 transition-colors leading-snug line-clamp-2 uppercase">
                  {p.name}
                </h3>

                {/* Ratings */}
                <div className="flex items-center gap-1 text-amber-400 text-[10px]">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span className="font-semibold text-gray-300">{p.rating.toFixed(1)}</span>
                  <span className="text-gray-600 font-mono">(Verified)</span>
                </div>

                {/* Specs bullets list */}
                <ul className="text-[10px] text-gray-500 space-y-1 pt-1 border-t border-gray-800/80 leading-tight font-sans">
                  {p.specs.slice(0, 3).map((spec, i) => (
                    <li key={i} className="truncate">▪ {spec}</li>
                  ))}
                </ul>
              </div>

              {/* Price & Action Row */}
              <div className="mt-4 pt-3 border-t border-gray-800 flex justify-between items-center gap-2">
                <div>
                  <span className="text-[8px] uppercase font-mono text-gray-500 block leading-none">Best Price</span>
                  <span className="text-sm font-extrabold text-white font-mono">₹{p.price.toLocaleString('en-IN')}</span>
                </div>

                <button
                  onClick={() => handleEnquiry(p.name)}
                  className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0 rounded-none"
                >
                  Enquire Now
                </button>
              </div>

            </div>
          ))}

          {filteredProducts.length === 0 && (
            <div className="col-span-full text-center py-12 rounded-none border border-dashed border-gray-800 bg-brand-panel/40">
              <HelpCircle className="mx-auto h-8 w-8 text-gray-600 mb-2" />
              <p className="text-xs text-gray-500 font-mono">No products match your current filters.</p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setSelectedBrand('All');
                  setMaxPrice(20000);
                }}
                className="mt-4 text-xs font-semibold text-cyan-400 underline hover:text-cyan-300 cursor-pointer"
              >
                Reset Filter Parameters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
