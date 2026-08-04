import React, { useState } from 'react';
import {
  ShoppingCart,
  Zap,
  ExternalLink,
  Play,
  CheckCircle2,
  ShieldCheck,
  Star,
  Globe,
  Tag,
  ArrowRight,
  Store,
  ArrowLeft
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import ProductLoader from '../../../components/loaders/ProductLoader';
import { usePackage } from '../../package/hook/usePackage';
import BuyButton from '../../order/components/BuyButton';

// Dummy Data for 5 Related Products
const dummyRelatedProducts = [
  {
    id: 'rel-1',
    title: 'Axiom GSAP Landing Page',
    price: 29,
    category: 'UI Components',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rel-2',
    title: 'Vanta 3D Interactive Canvas',
    price: 45,
    category: 'WebGL Themes',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rel-3',
    title: 'Pulse Animated Dashboard',
    price: 52,
    category: 'React App Base',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rel-4',
    title: 'Nebula Fullstack Starter Kit',
    price: 68,
    category: 'Next.js Templates',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rel-5',
    title: 'Minimalist Portfolio Codebase',
    price: 24,
    category: 'Frontend Templates',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80'
  }
];

export default function ProductDetailPage() {
  const { productId } = useParams()
  const { handleCreatePackage } = usePackage();
  const { currentProduct, productLoading } = useSelector((s) => s.feature)
  const { user } = useSelector((s) => s.auth)
  const { addPackageLoading } = useSelector((s) => s.package)
  if (productLoading) return <ProductLoader />

  const mainInfo = currentProduct?.[0];
  const mediaInfo = currentProduct?.[1];

  const galleryList = [
    { type: 'image', url: mainInfo?.coverImage, label: 'Cover' },
    ...mediaInfo.images.map((img, i) => ({ type: 'image', url: img, label: `Preview ${i + 1}` })),
    ...(mediaInfo?.demoVideo ? [{ type: 'video', url: mediaInfo?.demoVideo, label: 'Demo Video' }] : [])
  ];

  const [activeMedia, setActiveMedia] = useState(galleryList[0]);
  const [addedToCart, setAddedToCart] = useState(false);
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

  const handleAddToCart = async () => {
    const res = await handleCreatePackage(productId);
  };

  if (addPackageLoading) return <ProductLoader />



  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased py-5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">

        <Link to={`/`} className="bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-800 transition-colors rounded-full p-2 inline-flex items-center gap-1 text-sm font-medium mb-4">
          <ArrowLeft />
          Back to Dashboard
        </Link>
        {/* Main Product Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

            {/* Left Column: Media Gallery */}
            <div className="lg:col-span-7 space-y-4">
              {/* Active Display Window */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-950 border border-slate-200 shadow-inner group">
                {activeMedia.type === 'video' ? (
                  <video
                    src={activeMedia.url}
                    controls
                    autoPlay
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={activeMedia.url}
                    alt={mainInfo.title}
                    className="w-full h-full object-fit transition-all duration-300 group-hover:scale-105"
                  />
                )}
                <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-md tracking-wide">
                  {activeMedia.type === 'video' ? 'Video Demo' : 'Image Preview'}
                </span>
              </div>

              {/* Thumbnails Strip */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-300">
                {galleryList.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveMedia(item)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${activeMedia.url === item.url
                      ? 'border-indigo-600 scale-95 shadow-md'
                      : 'border-slate-200 hover:border-slate-300 opacity-70 hover:opacity-100'
                      }`}
                  >
                    {item.type === 'video' ? (
                      <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center text-white">
                        <Play className="w-5 h-5 fill-white" />
                        <span className="text-[10px] mt-1 font-medium">Video</span>
                      </div>
                    ) : (
                      <img src={item.url} alt="" className="w-full h-full object-cover" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Product Information & Purchase Controls */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Category & Status */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                    <Tag className="w-3.5 h-3.5" />
                    {mainInfo.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    Updated {new Date(mainInfo.updatedAt).toLocaleDateString()}
                  </span>
                </div>

                {/* Title */}
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight capitalize">
                  {mainInfo.title}
                </h1>

                {/* Price Display */}
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-3xl sm:text-4xl font-black text-slate-900">
                        {formatPrice(mainInfo.price.amount, mainInfo.price.currency)}
                  </span>
                  <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                    {mainInfo.price.currency}
                  </span>
                </div>

                {/* Live Preview Button */}
                {mediaInfo.liveLink && (
                  <a
                    href={mediaInfo.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                    View Live Preview Demo
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4">
                  {mainInfo.description}
                </p>

                {/* Feature Bullet Points */}
                <ul className="space-y-2 text-sm text-slate-600 pt-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Complete source code & assets included
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> High-performance GSAP animations
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Fully responsive across all devices
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleAddToCart}
                    className={`w-full py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 border transition-all ${addedToCart
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                      : 'bg-white border-slate-300 hover:bg-slate-50 text-slate-800'
                      }`}
                  >
                    {addedToCart ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Added to Package
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" /> Add in Package
                      </>
                    )}
                  </button>

                  {/* Buy Button */}
                  <BuyButton productId={productId} user={user} />
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-1">
                  <ShieldCheck className="w-4 h-4 text-slate-400" /> Secure payment processing & immediate digital download
                </div>
              </div>

              {/* Seller Information Card */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 flex items-start gap-4">
                <img
                  src={mainInfo.seller.profileImage}
                  alt={mainInfo.seller.brandName}
                  className="w-12 h-12 rounded-full object-cover border border-slate-300 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Store className="w-3.5 h-3.5 text-slate-400" />
                    <h4 className="text-sm font-bold text-slate-900 truncate">
                      {mainInfo.seller.brandName}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                    {mainInfo.seller.description}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Related Products
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Handpicked frontend templates and UI kits you might like
              </p>
            </div>
            <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 5 Random Dummy Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {dummyRelatedProducts.map((prod) => (
              <div
                key={prod.id}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 relative">
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[11px] font-bold text-slate-800 shadow-sm flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    {prod.rating}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600">
                      {prod.category}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 mt-0.5">
                      {prod.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-base font-extrabold text-slate-900">
                      ${prod.price}
                    </span>
                    <button className="text-xs font-semibold text-slate-700 hover:text-indigo-600 bg-slate-100 hover:bg-indigo-50 px-2.5 py-1.5 rounded-lg transition-colors">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}