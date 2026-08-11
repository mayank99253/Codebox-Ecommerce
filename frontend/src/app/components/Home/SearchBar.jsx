import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Search, X, Package, ArrowRight } from 'lucide-react';
import { useFeature } from '../../feature/feature/hook/useFeature';

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Retrieve products from Redux (adjust selector matching your slice name)
    const { handleGetProductById} = useFeature();
      const { allProductsLoading, allProducts, productLoading } = useSelector((s) => s.feature);
  
  const products = [...allProducts]

  // Filter products for the live dropdown menu (top 5 results)
  const filteredProducts = searchTerm.trim()
    ? products.filter((prod) =>
        prod.product?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.product?.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.product?.description?.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 5)
    : [];

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Redirect to /search-product on Enter or Form submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    setIsOpen(false);
    navigate(`/search-product?q=${encodeURIComponent(searchTerm.trim())}`);
  };

  // Direct redirection to Product Detail page
  const handleProductClick = async(productId) => {
    const res = await handleGetProductById(productId);
    if (res) {
        navigate(`/product/${productId}`);
        setIsOpen(false);
        setSearchTerm('');
    }
  };

  return (
    <div className="relative w-full max-w-md" ref={dropdownRef}>
      {/* Search Input Form */}

      <form onSubmit={handleSearchSubmit} className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search products, categories..."
          className="w-full border border-white/40 text-amber-50 placeholder-amber-200/40 text-sm rounded-xl pl-10 pr-10 py-2.5 focus:outline-none focus:border-white/50 focus:ring-1 focus:ring-white/30 transition-all"
        />
        <Search className="w-4 h-4 text-white/70 absolute left-3.5 top-1/2 -translate-y-1/2" />

        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
            aria-label='clear search'
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {/* Instant Search Results Preview Dropdown */}
      {isOpen && searchTerm.trim() && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#14100b] border border-amber-950/50 rounded-xl shadow-2xl overflow-hidden z-50 divide-y divide-white/5">
          {filteredProducts.length > 0 ? (
            <>
              <div className="p-2 space-y-1">
                {filteredProducts.map((item) => (
                  <div
                    key={item._id}
                    onClick={() => handleProductClick(item.product._id)}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-amber-500/10 cursor-pointer transition-colors group"
                  >
                    <img
                      src={item.coverImage || item.product?.coverImage || 'https://via.placeholder.com/80'}
                      alt={item.product?.title}
                      className="w-10 h-10 rounded-md object-cover border border-white/10 shrink-0"
                    />
                    <div className="flex-1 overflow-hidden">
                      <p className="text-xs font-semibold text-amber-50 truncate group-hover:text-amber-400">
                        {item.product?.title}
                      </p>
                      <p className="text-[11px] text-amber-200/50 truncate">
                        {item.product?.category || 'Product'} • ₹{item.product?.price?.amount || 0}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* View All Matches Footer */}
              <button
                onClick={handleSearchSubmit}
                className="w-full flex items-center justify-between px-4 py-2.5 bg-amber-500/5 hover:bg-amber-500/15 text-amber-400 text-xs font-medium transition-colors"
              >
                <span>View all results for "{searchTerm}"</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <div className="p-4 text-center text-xs text-amber-200/50 flex flex-col items-center gap-1">
              <Package className="w-6 h-6 text-amber-500/30" />
              <span>No products found for "{searchTerm}"</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;