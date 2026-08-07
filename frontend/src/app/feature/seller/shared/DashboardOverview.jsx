import React from 'react';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  MoreVertical,
  CheckCircle2,
  Clock,
  Truck,
  Mail,
  Calendar,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function DashboardOverview() {
  const { user } = useSelector((s) => s.auth);
  const { seller } = useSelector((s) => s.seller);

  // Fallback / Data provided for seller details
  const sellerData = seller || {
    _id: "6a748ad5e4462cf11cd14cd9",
    seller: "6a72cc09167262f0e022a281",
    brandName: "Moon Rise",
    description: "Moonrise is a very trusted company. Moon rise provide a service called Website building if you are want to your. Custom website for your business. And increasing the sales, so, so you can contact us.",
    profileImage: "https://ik.imagekit.io/vlzjheniy/profle/profileImage_x56tTdZ4A",
    bannerImage: "https://ik.imagekit.io/vlzjheniy/banner/bannerImage_5OLN-8xLT",
    createdAt: "2026-08-06T13:23:33.899Z",
    updatedAt: "2026-08-06T13:23:33.899Z",
    __v: 0
  };

  const sellerEmail = user?.email || "contact@moonrise.com";

  const stats = [
    { title: 'Total Revenue', value: '$12,480.00', change: '+14.2%', isPositive: true, icon: DollarSign, color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    { title: 'Total Orders', value: '384', change: '+8.1%', isPositive: true, icon: ShoppingCart, color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
    { title: 'Active Products', value: '42', change: '+3 new', isPositive: true, icon: Package, color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    { title: 'Store Rating', value: '4.9 / 5.0', change: '-0.1', isPositive: false, icon: Star, color: 'bg-amber-500/10 text-amber-300 border-amber-500/20' },
  ];

  const recentOrders = [
    { id: '#ORD-9482', customer: 'Alex Johnson', item: 'Custom E-commerce Website', price: '$1,249.00', status: 'Completed' },
    { id: '#ORD-9481', customer: 'Sarah Miller', item: 'Landing Page Design', price: '$489.00', status: 'Processing' },
    { id: '#ORD-9480', customer: 'David Chen', item: 'Full Stack Web App Development', price: '$2,129.00', status: 'Completed' },
    { id: '#ORD-9479', customer: 'Emma Watson', item: 'Website Optimization Package', price: '$239.00', status: 'Pending' },
    { id: '#ORD-9478', customer: 'Michael Brown', item: 'UI/UX Redesign Service', price: '$859.00', status: 'Completed' },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" /> Completed
          </span>
        );
      case 'Processing':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Truck className="w-3.5 h-3.5" /> Processing
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/20">
            <Clock className="w-3.5 h-3.5" /> Pending
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0906] text-amber-50/90 p-4 sm:p-6 lg:p-8 space-y-8 font-sans">
      
      {/* ==================== 1. SELLER BANNER & PROFILE HERO ==================== */}
      <div className="relative rounded-2xl overflow-hidden bg-[#16120e] border border-amber-900/30 shadow-2xl">
        {/* Banner Image */}
        <div className="h-48 sm:h-64 md:h-72 w-full relative overflow-hidden bg-zinc-900">
          <img 
            src={sellerData.bannerImage} 
            alt="Seller Banner" 
            className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16120e] via-[#16120e]/40 to-transparent" />
        </div>

        {/* Profile Content Overlay */}
        <div className="relative px-6 pb-6 pt-0 sm:px-8 -mt-16 sm:-mt-20">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
              {/* Profile Image / Brand Avatar */}
              <div className="relative group">
                <img 
                  src={sellerData.profileImage} 
                  alt={sellerData.brandName} 
                  className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-4 border-[#0C0906] shadow-xl bg-zinc-900"
                />
                <span className="absolute bottom-2 right-2 p-1.5 bg-amber-500 text-black rounded-full shadow-lg" title="Verified Seller">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              </div>

              {/* Brand Info */}
              <div className="space-y-1.5 mb-1">
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-amber-100 tracking-tight">
                    {sellerData.brandName}
                  </h1>
                  <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Active Partner
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-amber-200/60 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-amber-400" />
                    {sellerEmail}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    Member since {new Date(sellerData.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action Button */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <button className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2">
                <Link to={'/dashboard/settings'}>Edit Store Front</Link>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Store Description */}
          {sellerData.description && (
            <div className="mt-5 pt-4 border-t border-amber-900/20 max-w-4xl">
              <p className="text-xs sm:text-sm text-amber-100/70 leading-relaxed">
                {sellerData.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ==================== 2. KEY METRICS STATS GRID ==================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-[#16120e] p-5 rounded-2xl border border-amber-900/20 shadow-lg hover:border-amber-500/30 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-200/50 uppercase tracking-wider">{stat.title}</span>
                <div className={`p-2.5 rounded-xl border ${stat.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-2xl font-bold text-amber-50">{stat.value}</span>
                <span className={`text-xs font-semibold flex items-center gap-0.5 ${stat.isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {stat.isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ==================== 3. RECENT ORDERS & TOP PRODUCTS ==================== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        
        {/* Recent Sales Table */}
        <div className="lg:col-span-2 bg-[#16120e] rounded-2xl border border-amber-900/20 shadow-xl overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-5 border-b border-amber-900/20 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-amber-100 text-base sm:text-lg">Recent Sales</h3>
                <p className="text-xs text-amber-200/50 mt-0.5">Latest service orders and client transactions</p>
              </div>
              <button className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors">
                View All <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm text-amber-100/70">
                <thead className="bg-[#100d0a] text-xs font-semibold uppercase text-amber-200/40 border-b border-amber-900/20">
                  <tr>
                    <th className="px-6 py-3.5">Order ID</th>
                    <th className="px-6 py-3.5">Customer</th>
                    <th className="px-6 py-3.5">Service</th>
                    <th className="px-6 py-3.5">Amount</th>
                    <th className="px-6 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-900/10">
                  {recentOrders.map((order, i) => (
                    <tr key={i} className="hover:bg-amber-500/5 transition-colors">
                      <td className="px-6 py-4 font-medium text-amber-400">{order.id}</td>
                      <td className="px-6 py-4 font-medium text-amber-100">{order.customer}</td>
                      <td className="px-6 py-4 text-amber-100/60">{order.item}</td>
                      <td className="px-6 py-4 font-bold text-amber-100">{order.price}</td>
                      <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Top Products / Sidebar Panel */}
        <div className="bg-[#16120e] p-5 rounded-2xl border border-amber-900/20 shadow-xl flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-amber-900/20">
              <h3 className="font-bold text-amber-100 text-base sm:text-lg">Top Services</h3>
              <button className="text-amber-200/40 hover:text-amber-200 transition-colors">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5">
              {[
                { name: 'Custom Website Building', sales: '84 orders', revenue: '$8,958' },
                { name: 'UI/UX Redesign Pack', sales: '42 orders', revenue: '$4,722' },
                { name: 'SEO & Sales Optimization', sales: '24 orders', revenue: '$2,256' },
              ].map((prod, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 rounded-xl bg-[#100d0a] border border-amber-900/20 hover:border-amber-500/20 transition-all">
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-amber-100">{prod.name}</p>
                    <p className="text-xs text-amber-200/50 mt-0.5">{prod.sales}</p>
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold text-amber-400">{prod.revenue}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-900/10 border border-amber-500/20 text-center">
            <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Seller Growth Tip</p>
            <p className="text-xs text-amber-100/70 mt-1.5 leading-relaxed">
              Showcasing past client case studies on your brand profile can boost trust and increase website orders by up to 35%!
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}