import React, { useState, useRef, useEffect } from 'react';
import {
  ShoppingCart,
  ExternalLink,
  Play,
  CheckCircle2,
  ShieldCheck,
  Star,
  Globe,
  Tag,
  ArrowRight,
  Store,
  ArrowLeft,
  RefreshCw,
  AlertTriangle,
  Monitor,
  Smartphone,
  Tablet,
  MessageSquareText,
  Trash2,
  CornerDownRight,
  Plus
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ProductLoader from '../../../components/loaders/ProductLoader';
import { usePackage } from '../../package/hook/usePackage';
import BuyButton from '../../order/components/BuyButton';
import { useFeature } from '../hook/useFeature';
import { useProductReview } from '../../productReview/hook/useProductReview';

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
  const { handleGetAllProductReview, handleAddProductReview, handleDeleteProductReview, handleReplySellerToReview } = useProductReview();
  const { productReviews } = useSelector((s) => s.productReview);
  const { productId } = useParams();
  const { handleCreatePackage } = usePackage();
  const { currentProduct, productLoading, sellerLaoding } = useSelector((s) => s.feature);
  const { user } = useSelector((s) => s.auth);
  const { addPackageLoading } = useSelector((s) => s.package);
  const { seller } = useSelector((s) => s.seller);
  const { handleGetSellerById } = useFeature();
  const navigate = useNavigate();

  const [activeMedia, setActiveMedia] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);
  const [iframeLoading, setIframeLoading] = useState(true);
  const [iframeSlow, setIframeSlow] = useState(false);
  const [viewportMode, setViewportMode] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'
  const iframeTimerRef = useRef(null);

  // Form & Reply local states
  const [showForm, setShowForm] = useState(false);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');

  const mainInfo = currentProduct?.[0];
  const mediaInfo = currentProduct?.[1];

  // Check if active user is seller of this product
  const isOwner = mainInfo?.seller?._id === seller?._id

  // Build gallery only once product data exists
  const galleryList = mainInfo
    ? [
      { type: 'image', url: mainInfo?.coverImage, label: 'Cover' },
      ...(mediaInfo?.images || []).map((img, i) => ({ type: 'image', url: img, label: `Preview ${i + 1}` })),
      ...(mediaInfo?.demoVideo ? [{ type: 'video', url: mediaInfo?.demoVideo, label: 'Demo Video' }] : [])
    ]
    : [];

  useEffect(() => {
    handleGetAllProductReview(productId);
  }, [handleGetAllProductReview, productId]);

  // Set default active media once gallery is ready
  useEffect(() => {
    if (galleryList.length && !activeMedia) {
      setActiveMedia(galleryList[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mainInfo]);

  // Reset live demo iframe loading tracker
  useEffect(() => {
    if (mediaInfo?.liveLink) {
      setIframeLoading(true);
      setIframeSlow(false);
      clearTimeout(iframeTimerRef.current);
      iframeTimerRef.current = setTimeout(() => setIframeSlow(true), 4000);
    }
    return () => clearTimeout(iframeTimerRef.current);
  }, [mediaInfo?.liveLink]);

  const formatPrice = (amount, currency = 'USD') => {
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0
      }).format(amount);
    } catch (e) {
      return `${amount} ${currency}`;
    }
  };

  const handleAddToCart = async () => {
    await handleCreatePackage(productId);
    setAddedToCart(true);
  };

  const submitReviewHandler = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    await handleAddProductReview(productId, comment, rating );
    setComment('');
    setRating(5);
    setShowForm(false);
  };

  const submitReplyHandler = async (reviewId) => {
    if (!replyText.trim()) return;
    await handleReplySellerToReview(productId ,reviewId,replyText);
    setReplyText('');
    setReplyingTo(null);
  };

  if (productLoading || addPackageLoading || !mainInfo || !activeMedia) return <ProductLoader />;

  // Helper calculation for full-width demo iframe container widths
  const getViewportWidthClass = () => {
    switch (viewportMode) {
      case 'mobile':
        return 'w-[375px] h-[667px] my-4 rounded-2xl border-4 border-zinc-800 shadow-2xl';
      case 'tablet':
        return 'w-[768px] h-[720px] my-4 rounded-xl border-2 border-zinc-800 shadow-xl';
      case 'desktop':
      default:
        return 'w-full h-[650px]';
    }
  };

  const handleGetSellerStore = async (sellerId) => {
    const res = await handleGetSellerById(sellerId);
    if (res) {
      navigate(`/store/${sellerId}`);
    }
  };

  if (sellerLaoding) return <ProductLoader />;

  return (
    <div className="min-h-screen bg-[#0C0906] text-zinc-100 antialiased py-6 px-4 sm:px-6 lg:px-8 selection:bg-amber-500 selection:text-white">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* Top Back Navigation */}
        <Link
          to="/"
          className="bg-[#16120e] hover:bg-zinc-800 border border-amber-500/20 text-zinc-300 hover:text-white transition-colors rounded-full px-4 py-2 inline-flex items-center gap-2 text-sm font-medium mb-2 shadow-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Main Product Section */}
        <div className="bg-[#16120e] rounded-2xl shadow-2xl shadow-black/60 border border-amber-500/20 p-6 lg:p-8 space-y-10">

          {/* Top Half: Media Gallery & Purchase Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

            {/* Left Column: Media Gallery */}
            <div className="lg:col-span-7 space-y-4">
              {/* Active Display Window */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black border border-zinc-800/80 shadow-inner group">
                {activeMedia.type === 'video' && (
                  <video src={activeMedia.url} controls autoPlay className="w-full h-full object-cover" />
                )}

                {activeMedia.type === 'image' && (
                  <img
                    src={activeMedia.url}
                    alt={mainInfo.title}
                    className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
                  />
                )}

                <span className="absolute top-3 left-3 bg-[#0C0906]/80 backdrop-blur-md text-amber-400 text-xs font-semibold px-2.5 py-1 rounded-md tracking-wide border border-amber-500/20">
                  {activeMedia.type === 'video' ? 'Video Demo' : 'Image Preview'}
                </span>
              </div>

              {/* Thumbnails Strip */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {galleryList.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveMedia(item)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeMedia.url === item.url
                      ? 'border-amber-500 scale-95 shadow-lg shadow-amber-500/20'
                      : 'border-zinc-800 hover:border-zinc-700 opacity-60 hover:opacity-100'
                      }`}
                  >
                    {item.type === 'video' && (
                      <div className="w-full h-full bg-zinc-900 flex flex-col items-center justify-center text-zinc-300">
                        <Play className="w-5 h-5 fill-current" />
                        <span className="text-[10px] mt-1 font-medium">Video</span>
                      </div>
                    )}
                    {item.type === 'image' && <img src={item.url} alt="" className="w-full h-full object-cover" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Product Information & Purchase Controls */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Category & Status */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Tag className="w-3.5 h-3.5 text-amber-500" />
                    {mainInfo.category}
                  </span>
                  <span className="text-xs text-zinc-400">
                    Updated {new Date(mainInfo.updatedAt).toLocaleDateString()}
                  </span>
                </div>

                {/* Title */}
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight capitalize">
                  {mainInfo.title}
                </h1>

                {/* Price Display */}
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-3xl sm:text-4xl font-black text-amber-500">
                    {formatPrice(mainInfo.price.amount, mainInfo.price.currency)}
                  </span>
                  <span className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">
                    {mainInfo.price.currency}
                  </span>
                </div>

                {/* Description */}
                <p className="text-zinc-300 text-sm leading-relaxed border-t border-zinc-800/80 pt-4">
                  {mainInfo.description}
                </p>

                {/* Feature Bullet Points */}
                <ul className="space-y-2 text-sm text-zinc-400 pt-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Complete source code & assets included
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> High-performance GSAP animations
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Fully responsive across all devices
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-zinc-800/80">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleAddToCart}
                    className={`w-full py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 border transition-all ${addedToCart
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-zinc-800/80 border-zinc-700/50 hover:bg-zinc-700 text-zinc-100 shadow-md'
                      }`}
                  >
                    {addedToCart ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Added to Package
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" /> Add in Package
                      </>
                    )}
                  </button>

                  <BuyButton productId={productId} user={user} />
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-zinc-400 pt-1">
                  <ShieldCheck className="w-4 h-4 text-amber-500" /> Secure payment processing & immediate digital download
                </div>
              </div>

              {/* Seller Information Card */}
              <div
                onClick={() => { handleGetSellerStore(mainInfo.seller._id); }}
                className="bg-[#0C0906]/80 rounded-xl p-4 border border-zinc-800/80 flex items-start gap-4 hover:scale-[0.98] cursor-pointer transition-all duration-200">
                <img
                  src={mainInfo.seller.profileImage}
                  alt={mainInfo.seller.brandName}
                  className="w-12 h-12 rounded-full object-cover border border-zinc-700 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Store className="w-3.5 h-3.5 text-amber-500" />
                    <h4 className="text-sm font-bold text-white truncate">{mainInfo.seller.brandName}</h4>
                  </div>
                  <p className="text-xs text-zinc-400 mt-0.5 line-clamp-2">{mainInfo.seller.description}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Dedicated Full-Width Bottom Section: Live Interactive Preview */}
          {mediaInfo?.liveLink && (
            <div className="pt-8 border-t border-amber-500/20 space-y-4">
              {/* Header Bar Controls for Live Preview */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#0C0906] p-4 rounded-xl border border-zinc-800">
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-amber-500" />
                  <h3 className="text-lg font-bold text-white">Live Website Preview</h3>
                  <span className="text-xs px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 hidden md:inline-block">
                    Interactive Demo
                  </span>
                </div>

                {/* Device Viewport Toggle Controls */}
                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-1 gap-1">
                    <button
                      onClick={() => setViewportMode('desktop')}
                      className={`p-1.5 rounded-md flex items-center gap-1.5 text-xs font-medium transition-all ${viewportMode === 'desktop'
                        ? 'bg-amber-600 text-white shadow-md'
                        : 'text-zinc-400 hover:text-white'
                        }`}
                      title="Desktop View"
                    >
                      <Monitor className="w-4 h-4" />
                      <span className="hidden md:inline">Desktop</span>
                    </button>
                    <button
                      onClick={() => setViewportMode('tablet')}
                      className={`p-1.5 rounded-md flex items-center gap-1.5 text-xs font-medium transition-all ${viewportMode === 'tablet'
                        ? 'bg-amber-600 text-white shadow-md'
                        : 'text-zinc-400 hover:text-white'
                        }`}
                      title="Tablet View"
                    >
                      <Tablet className="w-4 h-4" />
                      <span className="hidden md:inline">Tablet</span>
                    </button>
                    <button
                      onClick={() => setViewportMode('mobile')}
                      className={`p-1.5 rounded-md flex items-center gap-1.5 text-xs font-medium transition-all ${viewportMode === 'mobile'
                        ? 'bg-amber-600 text-white shadow-md'
                        : 'text-zinc-400 hover:text-white'
                        }`}
                      title="Mobile View"
                    >
                      <Smartphone className="w-4 h-4" />
                      <span className="hidden md:inline">Mobile</span>
                    </button>
                  </div>

                  <a
                    href={mediaInfo.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-amber-400 border border-zinc-700/50 transition-colors shrink-0"
                  >
                    Open Fullsite <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Full-width Responsive Demo Iframe Wrapper */}
              <div className="relative w-full bg-[#0C0906] rounded-xl border border-zinc-800 overflow-hidden flex justify-center items-center">
                <div className={`transition-all duration-300 relative ${getViewportWidthClass()}`}>
                  <iframe
                    key={mediaInfo.liveLink}
                    src={mediaInfo.liveLink}
                    title="Live product preview"
                    className="w-full h-full bg-white rounded-lg"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    onLoad={() => setIframeLoading(false)}
                  />

                  {/* Loading indicator */}
                  {iframeLoading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0C0906]/95 z-10">
                      <RefreshCw className="w-6 h-6 text-amber-500 animate-spin" />
                      <span className="text-xs text-zinc-400">Loading interactive preview…</span>
                    </div>
                  )}

                  {/* Warning banner for slow framing / CSP blocks */}
                  {iframeSlow && (
                    <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-3 bg-[#0C0906]/95 border border-amber-500/40 rounded-lg px-4 py-2.5 shadow-xl">
                      <div className="flex items-center gap-2 text-xs text-amber-300 min-w-0">
                        <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">Taking a while — preview may be blocked by security policy.</span>
                      </div>
                      <a
                        href={mediaInfo.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 flex items-center gap-1 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-500 px-3 py-1.5 rounded-md transition-colors"
                      >
                        Open in new tab <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Related Products Section */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Related Products</h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Handpicked frontend templates and UI kits you might like
              </p>
            </div>
            <button className="text-sm font-semibold text-amber-500 hover:text-amber-400 flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {dummyRelatedProducts.map((prod) => (
              <div
                key={prod.id}
                className="group bg-[#16120e] rounded-xl border border-amber-500/20 overflow-hidden hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-200 flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-black relative">
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-[#0C0906]/90 backdrop-blur-sm px-2 py-0.5 rounded text-[11px] font-bold text-zinc-200 border border-amber-500/20 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    {prod.rating}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-500">
                      {prod.category}
                    </span>
                    <h3 className="text-sm font-semibold text-zinc-200 group-hover:text-amber-400 transition-colors line-clamp-1 mt-0.5">
                      {prod.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-zinc-800/80">
                    <span className="text-base font-extrabold text-white">${prod.price}</span>
                    <button className="text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-amber-600 px-2.5 py-1.5 rounded-lg transition-colors border border-zinc-700/40">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-[#16120e] rounded-2xl border border-amber-500/20 p-6 lg:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-500/20 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                Customer Reviews
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  {productReviews.length}
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Read authentic feedback from buyers or share your thoughts
              </p>
            </div>
            {seller?._id !== currentProduct?.[0]?.seller?._id && <button
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-sm transition-all shadow-lg shadow-amber-500/10"
            >
              <Plus className="w-4 h-4" />
              {showForm ? 'Cancel Review' : 'Add Review'}
            </button>}
          </div>

          {/* Add Review Form */}
          {showForm && (
            <form onSubmit={submitReviewHandler} className="bg-[#0C0906] border border-zinc-800 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-zinc-200">Leave Your Review</h3>

              <div className="space-y-2">
                <label className="text-xs text-zinc-400 font-medium block">Rating Stars ({rating} / 5)</label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setRating(s)}
                        className="p-1 text-amber-400 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-5 h-5 ${s <= rating ? 'fill-amber-400' : 'text-zinc-600'}`} />
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={rating}
                    onChange={(e) => setRating(Math.min(5, Math.max(1, Number(e.target.value))))}
                    className="w-16 bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs rounded-lg p-1.5 text-center focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-medium block">Message</label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share details about your experience with this product..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs rounded-lg p-3 focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-black font-bold text-xs transition-colors"
              >
                Submit Review
              </button>
            </form>
          )}

          {/* Reviews Grid */}
          <div className="overflow-x-scroll flex justify-center items-center  gap-5">
            {productReviews.length === 0 ? (
              <div className=" col-span-full flex flex-col items-center justify-center py-10 text-zinc-500">
                <MessageSquareText className="w-8 h-8 mb-2 text-zinc-600" />
                <p className="text-sm">No reviews yet. Be the first to leave one!</p>
              </div>
            ) : (
              productReviews.map((review) => (
                <div
                  key={review._id}
                  className="h-[40dvh] w-[20dvw] bg-[#0C0906] border border-zinc-800 rounded-xl p-5 aspect-square flex flex-col justify-between hover:border-amber-500/30 transition-all shadow-lg"
                >
                  <div className="space-y-3">
                    {/* Buyer Header & Action Buttons */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 text-sm font-semibold flex-shrink-0">
                          {review.buyer?.fullname?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-zinc-200 truncate">
                            {review.buyer?.fullname || 'Anonymous'}
                          </p>
                          <p className="text-[10px] text-zinc-500">
                            {new Date(review.createdAt).toLocaleDateString('en-US', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>

                      {user?._id && review?.buyer?._id && user?._id === review?.buyer?._id && <button
                        onClick={() => handleDeleteProductReview(productId,review._id)}
                        className="text-zinc-500 hover:text-rose-400 p-1 rounded-md hover:bg-rose-500/10 transition-colors"
                        title="Delete Review"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      }
                    </div>

                    {/* Star Rating + Numeric */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${star <= review.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'fill-zinc-800 text-zinc-800'
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-amber-400">{review.rating}.0</span>
                    </div>

                    {/* Comment Body */}
                    <p className="text-xs text-zinc-300 leading-relaxed line-clamp-4">
                      "{review.comment}"
                    </p>
                  </div>

                  {/* Seller Reply Box */}
                  <div className="space-y-2 pt-2 border-t border-zinc-800/80">
                    {review.sellerReply?.message ? (
                      <div className="pl-3 border-l-2 border-amber-500/40 bg-zinc-900/60 rounded-r-lg p-2">
                        <p className="text-[10px] font-semibold text-amber-400 mb-0.5">
                          Seller Reply
                        </p>
                        <p className="text-xs text-zinc-400 line-clamp-2">
                          {review.sellerReply.message}
                        </p>
                      </div>
                    ) : isOwner ? (
                      replyingTo === review._id ? (
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Write seller reply..."
                            className="w-full bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs rounded-md p-2 focus:outline-none focus:border-amber-500"
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => setReplyingTo(null)}
                              className="px-2 py-1 text-[10px] text-zinc-400 hover:text-white"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => submitReplyHandler(review._id)}
                              className="px-2 py-1 bg-amber-500 hover:bg-amber-600 text-black font-semibold text-[10px] rounded-md"
                            >
                              Send Reply
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setReplyingTo(review._id)}
                          className="flex items-center gap-1 text-[11px] font-medium text-amber-500 hover:text-amber-400 transition-colors"
                        >
                          <CornerDownRight className="w-3.5 h-3.5" />
                          Reply as Seller
                        </button>
                      )
                    ) : null}
                  </div>

                  {/* seller reply box */}

                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}