import React, { useEffect } from 'react';
import { useAuth } from '../feature/auth/hook/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useSeller } from '../feature/seller/hook/useSeller';
import { useFeature } from '../feature/feature/hook/useFeature';
import {
  Tag,
  ExternalLink,
  Video,
  Image as ImageIcon,
  User,
  ShoppingBag,
  ArrowRight,
  Loader,
  Store,
  ShoppingCart
} from 'lucide-react';
import ProductLoader from '../components/loaders/ProductLoader';
import Navbar from '../components/Navbar/Navbar';
import HeroSection from '../components/Home/HeroSection';

const Home = () => {
  const { handleLogout } = useAuth();
  const { user } = useSelector((s) => s.auth);
  const { seller } = useSelector((s) => s.seller);
  const { handleGetSeller } = useSeller();
  const { handleGetAllProducts, handleGetProductById } = useFeature();
  const { allProductsLoading, allProducts, productLoading } = useSelector((s) => s.feature);

  useEffect(() => {
    if (!seller) {
      handleGetSeller();
    }
    handleGetAllProducts();
  }, [handleGetSeller, handleGetAllProducts, seller]);

  const navigate = useNavigate();

  // Currency Formatter Helper
  const formatPrice = (amount, currency = 'USD') => {
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        maximumFractionDigits: 0
      }).format(amount);
    } catch (e) {
      return `${amount} ${currency}`;
    }
  };

  const handleGetProduct = async (productId) => {
    const res = await handleGetProductById(productId);
    console.log(res, productId);
    if (res) {
      navigate(`/product/${productId}`);
    }
  };

  const variantList = allProducts || [];

  if (productLoading) return <ProductLoader />;

  return (
    <div className="min-h-screen bg-[#0C0906] text-zinc-100 antialiased selection:bg-amber-500 selection:text-white">
      {/* Top Navbar Header */}
      <Navbar />

      {/* Main Content Area */}
      <main className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <HeroSection />

        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-500/20 pb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Explore Products
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Browse full-stack digital templates, animations, and source code.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 w-fit">
            {variantList.length} Items Available
          </span>
        </div>

        {/* Loading State */}
        {allProductsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-[#16120e] rounded-2xl border border-zinc-800/80 h-80 animate-pulse p-4 space-y-4"
              >
                <div className="bg-zinc-800/60 h-40 rounded-xl w-full" />
                <div className="bg-zinc-800/60 h-4 rounded w-3/4" />
                <div className="bg-zinc-800/60 h-4 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : variantList.length === 0 ? (
          <div className="text-center py-16 bg-[#16120e] rounded-2xl border border-dashed border-zinc-800">
            <p className="text-zinc-400 text-sm">No products found at the moment.</p>
          </div>
        ) : (
          /* Products Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {variantList.map((item) => {
              const prod = item.product || {};
              const coverImg = prod.coverImage || item.images?.[0];

              return (
                <div
                  key={item._id}
                  onClick={() => {
                    handleGetProduct(item.product._id);
                  }}
                  className="group cursor-pointer bg-[#16120e] rounded-2xl border border-amber-500/20 hover:border-amber-500/50 shadow-xl hover:shadow-amber-500/5 transition-all duration-300 flex flex-col overflow-hidden"
                >
                  {/* Banner / Cover Image */}
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    <img
                      src={coverImg}
                      alt={prod.title || 'Product Cover'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Category Tag */}
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-[#0C0906]/80 backdrop-blur-md text-amber-400 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-amber-500/20">
                      <Tag className="w-3 h-3 text-amber-500" />
                      {prod.category || 'Digital'}
                    </span>

                    {/* Price Badge */}
                    {prod.price && (
                      <span className="absolute bottom-3 right-3 bg-[#0C0906]/90 backdrop-blur-md text-amber-500 border border-amber-500/30 font-extrabold text-sm px-3 py-1 rounded-lg shadow-md">
                        {formatPrice(prod.price.amount, prod.price.currency)}
                      </span>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      {/* Title */}
                      <h3 className="font-bold text-white group-hover:text-amber-500 transition-colors line-clamp-2 leading-snug">
                        {prod.title || 'Untitled Product'}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                        {prod.description || 'No description provided.'}
                      </p>
                    </div>

                    {/* Media Attachments Bar */}
                    <div className="flex items-center gap-3 text-xs text-zinc-400 pt-1 border-t border-zinc-800/80">
                      {item.images?.length > 0 && (
                        <span className="inline-flex items-center gap-1 bg-zinc-800/80 border border-zinc-700/50 px-2 py-0.5 rounded text-[11px] font-medium text-zinc-300">
                          <ImageIcon className="w-3 h-3 text-zinc-400" />
                          {item.images.length} Images
                        </span>
                      )}
                      {item.demoVideo && (
                        <span className="inline-flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded text-[11px] font-medium text-amber-400">
                          <Video className="w-3 h-3 text-amber-500" />
                          Video Demo
                        </span>
                      )}
                    </div>

                    {/* Seller Footer */}
                    <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {/* Seller Profile Avatar */}
                        <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center overflow-hidden flex-shrink-0">
                          {typeof item.seller === 'object' && item.seller?.profileImage ? (
                            <img
                              src={item.seller.profileImage}
                              alt="Seller Avatar"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User className="w-4 h-4 text-zinc-400" />
                          )}
                        </div>

                        {/* Seller Name */}
                        <div className="min-w-0">
                          <p className="text-[11px] text-zinc-500 leading-none">Seller</p>
                          <p className="text-xs font-semibold text-zinc-300 truncate mt-0.5">
                            {typeof item.seller === 'object'
                              ? item.seller?.brandName || 'Verified Creator'
                              : `Store ${item.seller?.brandName || 'unknown'}`}
                          </p>
                        </div>
                      </div>

                      {/* Details / Action Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleGetProduct(item.product._id);
                        }}
                        className="p-2 rounded-lg bg-zinc-800/80 hover:bg-amber-600 text-zinc-300 hover:text-white transition-colors border border-zinc-700/50"
                        title="View Details"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;