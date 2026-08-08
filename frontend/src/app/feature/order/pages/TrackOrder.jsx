import React, { useEffect } from 'react';
import { Link } from "react-router-dom";
import { ArrowLeft, IndianRupee, Download } from "lucide-react";
import { useSelector } from 'react-redux';
import { useOrder } from '../hook/useOrder';
import ProductLoader from "../../../components/loaders/ProductLoader";

export default function TrackOrderPage() {
  const { getAllOrders, getAllOrdersLoading } = useSelector((s) => s.order);
  const { handleGetAllOrders } = useOrder();

  useEffect(() => {
    handleGetAllOrders();
  }, [handleGetAllOrders]);

  const orders = getAllOrders || [];

  // Helper to format timestamps
  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    return new Date(isoString).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Handler to download an individual product
  const handleDownloadProduct = (product) => {
    // Priority: use explicit downloadUrl if available, otherwise trigger download API by productId
    if (product.downloadUrl) {
      window.open(product.downloadUrl, '_blank');
    } else {
      console.log(`Downloading resource for product ID: ${product._id}`);
      // TODO: Call your download API or endpoint here
      // Example: window.open(`/api/v1/products/download/${product._id}`, '_blank');
    }
  };

  if (getAllOrdersLoading) return <ProductLoader />;

  return (
    <div className="min-h-screen bg-[#0C0906] text-amber-50/90 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header Section */}
        <header className="border-b border-amber-900/30 pb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-amber-100">Order History & Tracking</h1>
            <p className="text-sm text-neutral-400 mt-1">
              View and track all your completed purchases and digital assets.
            </p>
          </div>
          <Link to={'/'} className='text-white px-3 py-2 flex bg-amber-500 hover:bg-amber-600 rounded-lg items-center gap-2 w-fit transition-colors text-sm font-medium'>
            <ArrowLeft size={16} /> Back to Shop
          </Link>
        </header>

        {/* Empty State */}
        {orders.length === 0 && (
          <div className="text-center py-12 bg-[#14100C] border border-amber-900/30 rounded-xl">
            <p className="text-neutral-400">No orders found.</p>
          </div>
        )}

        {/* Order Cards Container */}
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-[#14100C] border border-amber-900/30 rounded-xl p-6 shadow-xl space-y-6 hover:border-amber-700/40 transition-colors"
            >
              {/* Order Top Bar: Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800/80 pb-4 text-xs sm:text-sm text-neutral-400">
                <div className="space-y-1">
                  <p className="text-neutral-500">Order ID</p>
                  <p className="font-mono text-amber-200/90 font-medium">#{order._id}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-neutral-500">Date Placed</p>
                  <p className="text-neutral-200">{formatDate(order.createdAt)}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-neutral-500">Payment ID</p>
                  <p className="font-mono text-neutral-300">{order.razorpayPaymentId || 'N/A'}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-neutral-500">Total Paid</p>
                  <p className="text-amber-400 font-bold flex items-center">
                    {order.currency === "INR" ? <IndianRupee size={14} /> : ""}{order.amount / 100}
                  </p>
                </div>
                <div>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                    order.status === 'paid' 
                      ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/50' 
                      : (order.status === 'created' ? 'bg-yellow-950/80 text-amber-300 border border-yellow-800/50' : "bg-red-950/80 text-red-400 border border-red-800/50")
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      order.status === 'paid' ? 'bg-emerald-400' : (order.status === 'created' ? 'bg-yellow-400' : "bg-red-500")
                    } mr-2 animate-pulse`}></span>
                    {order.status === "paid" ? "Paid" : (order.status === 'created' ? 'Pending' : 'Failed')}
                  </span>
                </div>
              </div>

              {/* Items List Section */}
              <div className="space-y-6 divide-y divide-neutral-800/50">
                {order.items?.map((item) => {
                  const product = item.product;
                  return (
                    <div key={item._id} className="flex flex-col md:flex-row gap-6 pt-4 first:pt-0">
                      {/* Product Cover Thumbnail */}
                      <div className="w-full md:w-48 h-36 rounded-lg overflow-hidden bg-neutral-900 shrink-0 border border-neutral-800">
                        <img
                          src={product?.coverImage}
                          alt={product?.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/300x200?text=No+Cover';
                          }}
                        />
                      </div>

                      {/* Product Info & Action */}
                      <div className="flex-1 space-y-3 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex justify-between items-start gap-2">
                            <h2 className="text-lg font-semibold text-neutral-100 leading-snug">
                              {product?.title}
                            </h2>
                            <p className="text-base font-bold text-amber-400 flex items-center shrink-0">
                              {product?.price?.currency === "INR" ? <IndianRupee size={16} /> : ""}
                              {item.price}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm text-neutral-400 line-clamp-2">
                            {product?.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                          {/* Seller Badge */}
                          {product?.seller && (
                            <div className="flex items-center gap-3">
                              <img
                                src={product.seller.profileImage}
                                alt={product.seller.brandName}
                                className="w-7 h-7 rounded-full object-cover border border-amber-500/20"
                                onError={(e) => {
                                  e.target.src = 'https://via.placeholder.com/40';
                                }}
                              />
                              <span className="text-xs text-neutral-300 font-medium">
                                Sold by <span className="text-amber-200">{product.seller.brandName}</span>
                              </span>
                            </div>
                          )}

                          {/* Individual Download Button per product */}
                          {order.status === 'paid' && (
                            <button
                              onClick={() => handleDownloadProduct(product)}
                              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-neutral-900 bg-emerald-400 hover:bg-emerald-300 active:bg-emerald-500 rounded-lg transition-colors shadow-md ml-auto"
                            >
                              <Download size={14} />
                              Download Code
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Status Timeline / Visual Tracker */}
              <div className="bg-[#090705] p-4 rounded-lg border border-amber-950/40">
                <p className="text-xs font-semibold text-neutral-400 mb-3">FULFILLMENT STATUS</p>
                <div className="flex items-center justify-between text-xs text-neutral-400 relative">
                  {/* Step 1 */}
                  <div className="flex items-center gap-2 z-10 bg-[#090705] pr-2">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-black font-bold flex items-center justify-center text-[10px]">
                      ✓
                    </div>
                    <span className="text-neutral-200 font-medium">Payment Confirmed</span>
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-center gap-2 z-10 bg-[#090705] px-2">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-black font-bold flex items-center justify-center text-[10px]">
                      ✓
                    </div>
                    <span className="text-neutral-200 font-medium">Access Granted</span>
                  </div>

                  {/* Step 3 */}
                  <div className="flex items-center gap-2 z-10 bg-[#090705] pl-2">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-black font-bold flex items-center justify-center text-[10px]">
                      ✓
                    </div>
                    <span className="text-emerald-400 font-medium">Completed</span>
                  </div>
                </div>
              </div>

              {/* Non-Paid Order Actions */}
              {order.status !== 'paid' && (
                <div className="flex items-center justify-end gap-3 pt-2 border-t border-neutral-800/80">
                  {order.status === 'created' ? (
                    <button className="px-4 py-2 text-xs font-semibold text-neutral-900 rounded-lg transition-colors bg-amber-400 hover:bg-amber-300">
                      Make Payment
                    </button>
                  ) : (
                    <button className="px-4 py-2 text-xs font-semibold text-neutral-900 rounded-lg transition-colors bg-red-400 hover:bg-red-300">
                      Delete Order
                    </button>
                  )}
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}