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

const Home = () => {
  const { handleLogout } = useAuth();
  const { user } = useSelector((s) => s.auth);
  const { seller } = useSelector((s) => s.seller);
  const { handleGetSeller } = useSeller();
  const { handleGetAllProducts, handleGetProductById } = useFeature();
  const { allProductsLoading, allProducts , productLoading } = useSelector((s) => s.feature);

  useEffect(() => {
    if (!seller) {
      handleGetSeller();
    }
    handleGetAllProducts();
  }, [handleGetSeller, handleGetAllProducts, seller]);

  const navigate = useNavigate()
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
    // Navigate to the product detail page
    console.log(res, productId)
    if (res) {
      navigate(`/product/${productId}`);
    }
  };

  const variantList = allProducts || [];

  if ( productLoading) return <ProductLoader />


  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased">
      {/* Top Navbar Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-600 rounded-lg text-white">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg text-slate-900 tracking-tight">
            Digital Store
          </span>
        </div>

        <div className="flex items-center gap-3">
        {!seller &&   <Link
            to={user?.emailVerified ? '/seller-register' : '/become-seller'}
            className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors"
          >
            Become Seller
          </Link>}

           {user && (
            <Link
              to="/package"
              className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-slate-200 hover:bg-slate-200 text-black shadow-sm transition-all"
            >
              <ShoppingCart size={16}/>
            </Link>
          )}
          {seller && (
            <Link
              to="/dashboard"
              className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all"
            >
              Dashboard
            </Link>
          )}
         

          <button
            onClick={handleLogout}
            className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Explore Products
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Browse full-stack digital templates, animations, and source code.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-200/70 text-slate-700 w-fit">
            {variantList.length} Items Available
          </span>
        </div>

        {/* Loading State */}
        {allProductsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-white rounded-2xl border border-slate-200 h-80 animate-pulse p-4 space-y-4"
              >
                <div className="bg-slate-200 h-40 rounded-xl w-full" />
                <div className="bg-slate-200 h-4 rounded w-3/4" />
                <div className="bg-slate-200 h-4 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : variantList.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300">
            <p className="text-slate-500 text-sm">No products found at the moment.</p>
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
                  onClick={() => { handleGetProduct(item.product._id) }}
                  className="group bg-white rounded-2xl border border-slate-200/80 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden"
                >
                  {/* Banner / Cover Image */}
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                    <img
                      src={coverImg}
                      alt={prod.title || 'Product Cover'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Category Tag */}
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">
                      <Tag className="w-3 h-3 text-indigo-400" />
                      {prod.category || 'Digital'}
                    </span>

                    {/* Price Badge */}
                    {prod.price && (
                      <span className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md text-slate-900 font-extrabold text-sm px-3 py-1 rounded-lg shadow-md">
                        {formatPrice(prod.price.amount, prod.price.currency)}
                      </span>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      {/* Title */}
                      <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 leading-snug">
                        {prod.title || 'Untitled Product'}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {prod.description || 'No description provided.'}
                      </p>
                    </div>

                    {/* Media Attachments Bar */}
                    <div className="flex items-center gap-3 text-xs text-slate-500 pt-1 border-t border-slate-100">
                      {item.images?.length > 0 && (
                        <span className="inline-flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded text-[11px] font-medium text-slate-600">
                          <ImageIcon className="w-3 h-3 text-slate-400" />
                          {item.images.length} Images
                        </span>
                      )}
                      {item.demoVideo && (
                        <span className="inline-flex items-center gap-1 bg-indigo-50 px-2 py-0.5 rounded text-[11px] font-medium text-indigo-600">
                          <Video className="w-3 h-3 text-indigo-500" />
                          Video Demo
                        </span>
                      )}
                    </div>

                    {/* Seller Footer */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {/* Seller Profile Avatar */}
                        <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden flex-shrink-0">
                          {typeof item.seller === 'object' && item.seller?.profileImage ? (
                            <img
                              src={item.seller.profileImage}
                              alt="Seller Avatar"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User className="w-4 h-4 text-slate-400" />
                          )}
                        </div>

                        {/* Seller Name */}
                        <div className="min-w-0">
                          <p className="text-[11px] text-slate-400 leading-none">Seller</p>
                          <p className="text-xs font-semibold text-slate-700 truncate mt-0.5">
                            {typeof item.seller === 'object'
                              ? item.seller?.brandName || 'Verified Creator'
                              : `Store ${item.seller?.brandName || 'unknown'}`}
                          </p>
                        </div>
                      </div>

                      {/* Details / Action Button */}
                      <button
                        onClick={() => { handleGetProduct(item.product._id) }}
                        className="p-2 rounded-lg bg-slate-100 hover:bg-indigo-600 text-slate-600 hover:text-white transition-colors"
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