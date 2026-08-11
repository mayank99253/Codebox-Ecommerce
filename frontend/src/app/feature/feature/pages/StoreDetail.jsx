import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Star,
  MessageSquarePlus,
  ShoppingBag,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Calendar,
  ArrowLeft,
  MessageSquareText,
  Trash2,
  CornerDownRight
} from 'lucide-react';
import { useFeature } from '../hook/useFeature';
import ProductLoader from '../../../components/loaders/ProductLoader';
import { useStoreReview } from '../../storeReview/hook/useStoreReview';
import { useEffect } from 'react';

const StoreDetail = () => {
  const { sellerId } = useParams();
  const { sellerById, sellerProducts, productLoading } = useSelector((s) => s.feature);
  const { seller } = useSelector((s) => s.seller);
  const { user } = useSelector((s) => s.auth);
  const { storeReviews, deleteReviewLoading, addReviewLoading, reviewsLoading } = useSelector((s) => s.storeReview);
  const { handleGetProductById } = useFeature()
  const { handleGetAllStoreReview, handleAddStoreReview, handleDeleteStoreReview, handleReplySellerToReview } = useStoreReview()
  const navigate = useNavigate()


  useEffect(() => {
    handleGetAllStoreReview(sellerId);
  }, [handleGetAllStoreReview])

  // Use Redux data if available, otherwise fall back to dummy data
  const store = sellerById
  const products = sellerProducts?.length ? sellerProducts : [];
  const isOwner = sellerId === seller?._id

  // Form & Reply local states
  const [showForm, setShowForm] = useState(false);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');


  const handleAddReview = async (e) => {
    e.preventDefault()
    await handleAddStoreReview(sellerId, comment, rating)
    setShowForm(false)
    setComment('')
    setRating(1)
  };

  const submitReplyHandler = async (reviewId) => {
    if (!replyText.trim()) return;
    await handleReplySellerToReview(sellerId ,reviewId,replyText);
    setReplyText('');
    setReplyingTo(null);
  };

  const formatPrice = (priceObj) => {
    if (!priceObj) return "Free";
    const symbol = priceObj.currency === "INR" ? "₹" : priceObj.currency;
    return `${symbol}${priceObj.amount}`;
  };

  const handleGetProduct = async (productId) => {
    const res = await handleGetProductById(productId);
    if (res) {
      navigate(`/product/${productId}`);
    }
  };

  if (productLoading && deleteReviewLoading && addReviewLoading && reviewsLoading) return <ProductLoader />

  return (
    <div className="min-h-screen relative bg-[#0C0906] text-amber-50/90 font-sans pb-20 selection:bg-amber-500/30 selection:text-amber-200">

      {/* Top Back Navigation */}
      <Link
        to="/"
        className="absolute top-5 left-10 z-50 bg-[#16120e] hover:bg-zinc-800 border border-amber-500/20 text-zinc-300 hover:text-white transition-colors rounded-full px-4 py-2 inline-flex items-center gap-2 text-sm font-medium mb-2 shadow-lg"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>
      {/* ================= SELLER BANNER & HEADER ================= */}
      <section className="relative w-full">
        {/* Banner Image with Overlay */}
        <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden bg-neutral-900 border-b border-amber-900/20">
          <img
            src={store.bannerImage}
            alt={store.brandName}
            className="w-full h-full object-cover object-center filter brightness-90 transition-transform duration-700 hover:scale-105"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0906] via-[#0C0906]/60 to-transparent" />
        </div>

        {/* Profile Info Overlay Box */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-20 sm:-mt-24 md:-mt-28 flex flex-col md:flex-row items-center md:items-end gap-6 bg-[#140f0a]/80 backdrop-blur-md p-6 rounded-2xl border border-amber-900/30 shadow-2xl shadow-black/80">

            {/* Profile Avatar */}
            <div className="relative group shrink-0">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-amber-700 rounded-2xl blur opacity-50 group-hover:opacity-80 transition duration-300"></div>
              <img
                src={store.profileImage}
                alt={store.brandName}
                className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-amber-500/40 bg-neutral-950 shadow-md"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80";
                }}
              />
            </div>

            {/* Seller Info Details */}
            <div className="flex-1 text-center md:text-left space-y-2">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-amber-100">
                  {store.brandName}
                </h1>
                <CheckCircle2 className="w-6 h-6 text-amber-500 fill-amber-500/20" />
              </div>

              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-3xl">
                {store.description}
              </p>

              {/* Badges / Stats */}
              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs sm:text-sm text-neutral-400">
                <span className="flex items-center gap-1.5 bg-amber-950/40 border border-amber-800/30 px-3 py-1 rounded-full text-amber-300">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Verified Creator
                </span>
                <span className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full">
                  <ShoppingBag className="w-4 h-4 text-amber-500" />
                  {products.length} Products
                </span>
                {store.createdAt && (
                  <span className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full">
                    <Calendar className="w-4 h-4 text-neutral-400" />
                    Member since {new Date(store.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                  </span>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= PRODUCTS CATALOG SECTION ================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex items-center justify-between border-b border-amber-900/20 pb-4 mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-amber-100 flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-amber-500" />
              Store Products
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Browse digital assets, code bases, and themes by {store.brandName}
            </p>
          </div>
          <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1.5 rounded-full font-medium">
            {products.length} Items Available
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product) => (
            <div
              key={product._id}
              onClick={() => { handleGetProduct(product._id) }}
              className="group flex flex-col bg-[#140f0a] border border-amber-900/20 hover:border-amber-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-950/30"
            >
              {/* Product Cover Image */}
              <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
                <img
                  src={product.coverImage}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80";
                  }}
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-black/70 backdrop-blur-md text-amber-300 text-xs px-2.5 py-1 rounded-md border border-amber-500/30 font-medium uppercase tracking-wider">
                    {product.category || "Digital"}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex flex-col flex-1 p-5 space-y-3">
                <h3 className="font-semibold text-base sm:text-lg text-amber-50 group-hover:text-amber-400 transition-colors line-clamp-2">
                  {product.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-400 line-clamp-2 leading-relaxed flex-1">
                  {product.description}
                </p>

                {/* Footer: Price & CTA */}
                <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-neutral-500 block">Price</span>
                    <span className="text-xl font-bold text-amber-400">
                      {formatPrice(product.price)}
                    </span>
                  </div>

                  <button className="flex items-center gap-1.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-black font-semibold text-xs sm:text-sm px-4 py-2 rounded-xl shadow-md transition-all">
                    <span>View Product</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ================= REVIEWS SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-[#140f0a] border border-amber-900/30 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">

          {/* Section Header with Add Review Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-amber-100">
                  Customer Reviews
                </h2>
                <span className="flex items-center gap-1 bg-amber-500/10 text-amber-400 text-xs px-2.5 py-0.5 rounded-full font-medium">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />5/0
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                See what buyers have to say about products from {store.brandName}
              </p>
            </div>

            {seller?._id !== sellerId && <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center justify-center gap-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 active:scale-95 shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4 text-amber-400" />
              <span>{showForm ? 'Cancel Review' : 'Add Review'}</span>
            </button>}
          </div>

          {/* Add Review Form */}
          {showForm && (
            <form onSubmit={handleAddReview} className="bg-[#0C0906] border border-zinc-800 rounded-xl p-5 space-y-4">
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
          {/* Reviews Grid */}
          <div className="overflow-x-scroll flex justify-center items-center  gap-5">
            {storeReviews.length === 0 ? (
              <div className=" col-span-full flex flex-col items-center justify-center py-10 text-zinc-500">
                <MessageSquareText className="w-8 h-8 mb-2 text-zinc-600" />
                <p className="text-sm">No reviews yet. Be the first to leave one!</p>
              </div>
            ) : (
              storeReviews.map((review) => (
                <div
                  key={review._id}
                  className="h-[40dvh] w-[20dvw] bg-[#0C0906] border border-zinc-800 rounded-xl p-5 aspect-square flex flex-col justify-between hover:border-amber-500/30 transition-all shadow-lg"
                >
                  <div className="space-y-3">
                    {/* Buyer Header & Action Buttons */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 text-sm font-semibold flex-shrink-0">
                          {review.user?.fullname?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-zinc-200 truncate">
                            {review.user?.fullname || 'Anonymous'}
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

                      {user._id === review.user._id && <button
                        onClick={() => handleDeleteStoreReview(sellerId,review._id)}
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
                      "{review.review}"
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
      </section>

    </div>
  );
};

export default StoreDetail;