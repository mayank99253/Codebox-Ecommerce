import React, { useState } from 'react';
import {
  Store,
  CreditCard,
  Bell,
  ShieldCheck,
  Upload,
  Globe,
  Mail,
  Save,
  CheckCircle2,
  DollarSign,
  AlertCircle
} from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [isSaved, setIsSaved] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    storeName: 'MoonCode Digital Assets',
    storeSlug: 'mooncode',
    storeBio: 'High-quality React, Node.js, and Tailwind CSS templates & codebases for developers.',
    supportEmail: 'support@mooncode.dev',
    websiteUrl: 'https://mooncode.dev',
    payoutProvider: 'stripe',
    stripeAccountId: 'acct_1N982xLx90123',
    payoutCurrency: 'USD',
    emailNewSale: true,
    emailWeeklyDigest: true,
    emailSupportTickets: true,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Store Settings</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Configure your storefront details, payouts, and email preferences.
          </p>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSubmit}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-sm shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all w-fit"
        >
          {isSaved ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          {isSaved ? 'Changes Saved!' : 'Save Settings'}
        </button>
      </div>

      {/* Settings Layout: Tabs + Form Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Navigation Sidebar Tabs */}
        <div className="md:col-span-3 space-y-1">
          {[
            { id: 'general', label: 'Store Profile', icon: Store },
            { id: 'payouts', label: 'Payouts & Bank', icon: CreditCard },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'security', label: 'Security & Access', icon: ShieldCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="md:col-span-9 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <form onSubmit={handleSubmit}>
            {/* TAB 1: General Store Profile */}
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Storefront Branding
                </h3>

                {/* Logo & Banner Upload Preview */}
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-indigo-50 border-2 border-dashed border-indigo-200 flex items-center justify-center text-indigo-600 font-bold text-xl overflow-hidden">
                      MC
                    </div>
                    <button
                      type="button"
                      className="absolute -bottom-1 -right-1 bg-white border border-slate-200 p-1.5 rounded-lg text-slate-600 hover:text-indigo-600 shadow-sm"
                    >
                      <Upload className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Store Logo</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Square logo PNG or SVG recommended (500x500px).
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Store Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Store Name
                    </label>
                    <input
                      type="text"
                      name="storeName"
                      value={formData.storeName}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>

                  {/* Public Store URL Slug */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Store URL
                    </label>
                    <div className="flex rounded-xl border border-slate-200 bg-slate-50 overflow-hidden text-xs">
                      <span className="px-3 py-2 text-slate-400 bg-slate-100 border-r border-slate-200 font-medium">
                        codebox.dev/
                      </span>
                      <input
                        type="text"
                        name="storeSlug"
                        value={formData.storeSlug}
                        onChange={handleInputChange}
                        className="w-full bg-transparent px-3 py-2 font-semibold text-slate-800 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Bio / Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Store Bio
                  </label>
                  <textarea
                    rows={3}
                    name="storeBio"
                    value={formData.storeBio}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                {/* Contact Email & Website */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Support Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="email"
                        name="supportEmail"
                        value={formData.supportEmail}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      External Portfolio Website
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="url"
                        name="websiteUrl"
                        value={formData.websiteUrl}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Payouts & Stripe */}
            {activeTab === 'payouts' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Payout Provider Configuration
                </h3>

                <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 flex items-start gap-3">
                  <DollarSign className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-indigo-900">Automatic Weekly Payouts</h4>
                    <p className="text-[11px] text-indigo-700 mt-0.5">
                      Payouts are automatically wired directly to your connected bank account every Monday morning.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Connected Account ID
                    </label>
                    <input
                      type="text"
                      disabled
                      value={formData.stripeAccountId}
                      className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-mono font-semibold text-slate-500 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Payout Currency
                    </label>
                    <select
                      name="payoutCurrency"
                      value={formData.payoutCurrency}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    >
                      <option value="USD">USD ($) - United States Dollar</option>
                      <option value="EUR">EUR (€) - Euro</option>
                      <option value="GBP">GBP (£) - British Pound</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Email Notifications */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Email Alerts & Preferences
                </h3>

                <div className="space-y-4">
                  <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 transition">
                    <div>
                      <p className="text-xs font-bold text-slate-800">New Purchase Alerts</p>
                      <p className="text-[11px] text-slate-400">
                        Receive instant emails whenever a customer purchases your codebase.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      name="emailNewSale"
                      checked={formData.emailNewSale}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 border-slate-300"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 transition">
                    <div>
                      <p className="text-xs font-bold text-slate-800">Weekly Performance Report</p>
                      <p className="text-[11px] text-slate-400">
                        A summary of weekly sales metrics, revenue, and total downloads.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      name="emailWeeklyDigest"
                      checked={formData.emailWeeklyDigest}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 border-slate-300"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* TAB 4: Security */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Store Access & Security
                </h3>

                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-amber-900">Two-Factor Authentication Enabled</h4>
                    <p className="text-[11px] text-amber-700 mt-0.5">
                      Your seller dashboard is protected with 2FA verification.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    className="text-xs font-semibold text-rose-600 hover:text-rose-700 border border-rose-200 bg-rose-50 px-4 py-2 rounded-xl transition"
                  >
                    Deactivate Seller Account
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}