import React, { useState } from 'react';
import {
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Calendar,
  Sparkles,
  Code2,
  Users,
  ChevronDown
} from 'lucide-react';

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('30d');

  // Overview metrics
  const analyticsStats = [
    {
      title: 'Total Revenue',
      value: '$14,280.00',
      change: '+18.4%',
      isPositive: true,
      period: 'vs last month',
      icon: DollarSign,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Listing Impressions',
      value: '48,290',
      change: '+24.1%',
      isPositive: true,
      period: 'vs last month',
      icon: Eye,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Conversion Rate',
      value: '3.42%',
      change: '+0.8%',
      isPositive: true,
      period: 'vs last month',
      icon: TrendingUp,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Total Downloads',
      value: '512',
      change: '-2.1%',
      isPositive: false,
      period: 'vs last month',
      icon: Download,
      color: 'bg-amber-50 text-amber-600',
    },
  ];

  // Revenue monthly breakdown data
  const monthlyRevenueData = [
    { month: 'Jan', amount: 4200, height: '40%' },
    { month: 'Feb', amount: 5800, height: '55%' },
    { month: 'Mar', amount: 7100, height: '68%' },
    { month: 'Apr', amount: 6400, height: '60%' },
    { month: 'May', amount: 8900, height: '82%' },
    { month: 'Jun', amount: 11200, height: '95%' },
    { month: 'Jul', amount: 14280, height: '100%' },
  ];

  // Top products performance
  const topPerformers = [
    { title: 'SaaS Engine - React & Node', sales: 184, revenue: '$9,016.00', growth: '+22%' },
    { title: 'Tailwind UI Admin Dashboard', sales: 128, revenue: '$3,712.00', growth: '+14%' },
    { title: 'Node.js Microservices Kit', sales: 76, revenue: '$6,764.00', growth: '+8%' },
    { title: 'AI Chatbot UI Widget', sales: 45, revenue: '$855.00', growth: '+31%' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Store Analytics <Sparkles className="w-5 h-5 text-amber-500" />
          </h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Gain insights into product traffic, sales conversion, and revenue growth.
          </p>
        </div>

        {/* Time Filter */}
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl p-1 shadow-sm w-fit">
          <Calendar className="w-4 h-4 text-slate-400 ml-2" />
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-transparent text-xs font-semibold text-slate-700 pr-3 py-1.5 focus:outline-none cursor-pointer"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">This Year</option>
          </select>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {analyticsStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.title}</span>
                <div className={`p-2 rounded-xl ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
                <span className={`text-xs font-semibold flex items-center gap-0.5 ${stat.isPositive ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {stat.isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">{stat.period}</p>
            </div>
          );
        })}
      </div>

      {/* Main Bar Chart Visualization */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">Revenue Overview</h3>
            <p className="text-xs text-slate-500 mt-0.5">Monthly gross revenue performance across all codebases</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-slate-600">
              <span className="w-3 h-3 rounded-full bg-indigo-600 inline-block"></span> Sales Revenue
            </span>
          </div>
        </div>

        {/* CSS Bar Chart */}
        <div className="h-64 w-full flex items-end justify-between gap-3 pt-8 pb-2 px-2 border-b border-slate-100">
          {monthlyRevenueData.map((item, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
              {/* Tooltip on Hover */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded mb-2 pointer-events-none shrink-0 shadow-md">
                ${item.amount.toLocaleString()}
              </div>
              {/* Bar Container */}
              <div className="w-full bg-slate-100 rounded-t-lg h-full flex items-end overflow-hidden">
                <div
                  style={{ height: item.height }}
                  className="w-full bg-indigo-600 group-hover:bg-indigo-500 rounded-t-lg transition-all duration-300"
                ></div>
              </div>
              {/* Month Label */}
              <span className="text-xs font-medium text-slate-500 mt-3">{item.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Two-Column Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top Product Revenue Breakdown */}
        <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Top Code Assets</h3>
              <p className="text-xs text-slate-500">Highest grossing items this period</p>
            </div>
            <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">View All</button>
          </div>

          <div className="space-y-4">
            {topPerformers.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                    #{i + 1}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">{item.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.sales} sales</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-extrabold text-slate-900">{item.revenue}</p>
                  <p className="text-[11px] font-semibold text-emerald-600">{item.growth}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Funnel & Conversion Stats */}
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="pb-4 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-slate-900 text-lg">Conversion Funnel</h3>
              <p className="text-xs text-slate-500">How viewers turn into buyers</p>
            </div>

            <div className="space-y-4">
              {/* Funnel Step 1 */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Product Impressions</span>
                  <span>48,290</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-indigo-600 h-full w-full"></div>
                </div>
              </div>

              {/* Funnel Step 2 */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Page Views</span>
                  <span>12,400 (25.6%)</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full w-[45%]"></div>
                </div>
              </div>

              {/* Funnel Step 3 */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Purchases Completed</span>
                  <span>512 (4.1%)</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[18%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-bold text-slate-800">Traffic Highlight</p>
            <p className="text-xs text-slate-500 mt-1">
              Direct links from GitHub repositories generated 62% of your purchases this month.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}