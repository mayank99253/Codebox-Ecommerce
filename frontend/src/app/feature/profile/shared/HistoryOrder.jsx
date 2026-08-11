import React, { useEffect } from 'react';
import { usePurchaseHistory } from '../../purchaseHistory/hook/usePurchaseHistory';
import { useSelector } from 'react-redux';
import { ExternalLink, Calendar, CreditCard, Tag, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

const HistoryOrder = () => {
  const { handleGetPurchaseHistory } = usePurchaseHistory();
  const { purchaseHistory } = useSelector((s) => s.purchaseHistory);

  useEffect(() => {
    handleGetPurchaseHistory();
  }, [handleGetPurchaseHistory]);

  // Helper to format ISO dates
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Helper to format currency
  const formatCurrency = (amount, currency = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-[#0C0906] text-white p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-amber-50">Order History</h1>
            <p className="text-sm text-amber-200/60 mt-1">
              View and manage your previous educational purchases
            </p>
          </div>
          <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold px-3 py-1 rounded-full">
            {purchaseHistory?.length || 0} {purchaseHistory?.length === 1 ? 'Order' : 'Orders'}
          </span>
        </div>

        {/* Empty State */}
        {(!purchaseHistory || purchaseHistory.length === 0) && (
          <div className="flex flex-col items-center justify-center py-16 px-4 bg-[#14100b] rounded-2xl border border-white/5 text-center">
            <Package className="w-12 h-12 text-amber-500/40 mb-3" />
            <h3 className="text-lg font-semibold text-amber-100/80">No orders found</h3>
            <p className="text-sm text-amber-200/50 mt-1 max-w-sm">
              You haven't made any purchases yet. Your completed orders will show up here.
            </p>
          </div>
        )}

        {/* Order Cards List */}
        <div className="space-y-6">
          {purchaseHistory?.map((item) => {
            const product = item.product || {};
            const seller = product.seller || {};

            return (
              <div
                key={item._id}
                className="bg-[#14100B] hover:bg-[#18130e] transition-colors border border-amber-900/20 rounded-2xl p-5 md:p-6 shadow-xl relative overflow-hidden group"
              >
                {/* Subtle Amber Glow Decorative Accent */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors" />

                {/* Top Bar: Order ID & Date */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-4 mb-4 text-xs md:text-sm text-amber-200/60">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-amber-500" />
                    <span>Purchased on {formatDate(item.purchasedAt || item.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-amber-900/20 px-2.5 py-1 rounded-md border border-amber-800/30 font-mono text-amber-300">
                    <span>Payment ID:</span>
                    <span className="font-semibold">{item.razorpayPaymentId || 'N/A'}</span>
                  </div>
                </div>

                {/* Body: Product Info & Price */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  {/* Left: Thumbnail & Details */}
                  <div className="flex items-start gap-4 flex-1">
                    {/* Cover Image */}
                    <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-black/40 border border-white/10 shrink-0">
                      <img
                        src={product.coverImage || 'https://via.placeholder.com/150'}
                        alt={item.title || 'Product Cover'}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Meta Details */}
                    <div className="space-y-2 flex-1">
                      {/* Category Badge */}
                      {product.category && (
                        <div className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20 font-medium">
                          <Tag className="w-3 h-3" />
                          {product.category}
                        </div>
                      )}

                      {/* Title */}
                      <h3 className="text-base md:text-lg font-semibold text-amber-50 line-clamp-1">
                        {item.title || product.title}
                      </h3>

                      {/* Description */}
                      {product.description && (
                        <p className="text-xs text-amber-200/60 line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                      )}

                      {/* Seller Info */}
                      {seller.brandName && (
                        <div className="flex items-center gap-2 pt-1">
                          {seller.profileImage && (
                            <img
                              src={seller.profileImage}
                              alt={seller.brandName}
                              className="w-4 h-4 rounded-full object-cover border border-amber-500/30"
                            />
                          )}
                          <span className="text-xs text-amber-300/80 font-medium">
                            By {seller.brandName}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Quantity, Price & Actions */}
                  <div className="flex md:flex-col justify-between items-end w-full md:w-auto border-t md:border-t-0 border-white/5 pt-4 md:pt-0">
                    <div className="text-left md:text-right">
                      <p className="text-xs text-amber-200/50 uppercase tracking-wider">
                        Total Amount
                      </p>
                      <p className="text-xl md:text-2xl font-bold text-amber-400 mt-0.5">
                        {formatCurrency(item.amount || item.price, item.currency)}
                      </p>
                      <p className="text-xs text-amber-200/60 mt-0.5">
                        Qty: {item.quantity || 1}
                      </p>
                    </div>

                    {/* View Details / Action Button */}
                    
                      <Link to={'/track-orders'}
                      className="mt-0 md:mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-300 hover:text-amber-100 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 rounded-lg transition-all">
                        View Order</Link>
                      <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Footer Meta info (IDs) */}
                <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap gap-4 text-[11px] font-mono text-amber-200/40">
                  <span>Order ID: {item.order}</span>
                  <span>Product ID: {product._id}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HistoryOrder;