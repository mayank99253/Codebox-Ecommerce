import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Upload,
  Code2,
  Package,
  DollarSign,
  FileText,
  Store,
  Sparkles,
  CheckCircle2,
  Image as ImageIcon,
  ArrowLeftIcon, Euro, PoundSterling, JapaneseYen, IndianRupee
} from 'lucide-react';
import {useProduct} from "../hook/useProduct.js"
import { useSelector } from 'react-redux';

export default function CreateProductPage() {
  const {handleCreateProduct} = useProduct()
  const {loading} = useSelector((s)=> s.product)

  const navigate = useNavigate();
  const [product, setProduct] = useState({
    title: '',
    description: '',
    currency: 'USD',
    amount: '',
  });

  const [coverImage, setCoverImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Constructing product matching your backend payload structure
    const formData = new FormData();
    formData.append('title', product.title);
    formData.append('description', product.description);
    formData.append('currency', product.currency);
    formData.append('amount', product.amount);
    if (coverImage) {
      formData.append('coverImageFile', coverImage);
    }

    const res = await handleCreateProduct(formData)
    if (res) navigate('/dashboard')

  };

  return (
    <div className="h-screen w-full bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="h-14 border-b border-slate-200 bg-white px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Link to='/dashboard' className="bg-gray-400 text-white p-1.5 rounded-lg">
            <ArrowLeftIcon className="w-3 h-3" />
          </Link >
          <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
            <Code2 className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900">
            Code<span className="text-indigo-600">Box</span>
          </span>
          <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-medium ml-2 border border-indigo-100">
            Seller Studio
          </span>
        </div>

        {/* Dummy Store Context Header */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
            <Store className="w-4 h-4 text-slate-500" />
            <span className="text-xs font-semibold text-slate-700">DevCraft Studio</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center font-bold text-xs justify-center border border-indigo-200">
            DC
          </div>
        </div>
      </header>

      {/* Main Content Dashboard Layout (No Scroll Fit) */}
      <main className="flex-1 p-4 lg:p-6 flex flex-col justify-center max-w-7xl w-full mx-auto ">
        <div className="mb-4 flex justify-between items-end shrink-0">
          <div>
            <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              List New Codebase <Sparkles className="w-4 h-4 text-amber-500" />
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Publish your source code, full-stack templates, or dev tools to the CodeBox marketplace.
            </p>
          </div>
        </div>

        {/* Unified Single-Page Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full max-h-[calc(100vh-140px)]">
          {/* Left Side: Form Controls */}
          <div className="md:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              {/* Product Title */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Listing Title
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="title"
                    required
                    value={product.title}
                    onChange={handleInputChange}
                    placeholder="e.g., SaaS Starter Kit - React, Node & Stripe Integration"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
                  />
                  <Package className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Description & Stack Details
                </label>
                <div className="relative">
                  <textarea
                    name="description"
                    rows="4"
                    required
                    value={product.description}
                    onChange={handleInputChange}
                    placeholder="Describe core features, tech stack, dependencies, and setup instructions..."
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition resize-none"
                  />
                  <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Price & Currency */}
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Currency
                  </label>
                  <select
                    name="currency"
                    value={product.currency}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition font-medium"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="JPY">JPY (¥)</option>
                    <option value="INR">INR (₹)</option>
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Price Amount
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="amount"
                      step="0.01"
                      required
                      value={product.amount}
                      onChange={handleInputChange}
                      placeholder="49.00"
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
                    />
                    {/* Inline conditional icon checks */}
                    {product.currency === 'INR' ? (
                      <IndianRupee className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    ) : product.currency === 'EUR' ? (
                      <Euro className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    ) : product.currency === 'GBP' ? (
                      <PoundSterling className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    ) : product.currency === 'JPY' ? (
                      <JapaneseYen className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    ) : (
                      <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-2">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> All fields map directly to request body
              </span>
              <button
                type="submit"
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-sm shadow-indigo-200 hover:shadow-indigo-300 transition-all active:scale-[0.98] flex items-center gap-2"
              >
               { loading ? "Publishing Product....." : "Publish Product"}
              </button>
            </div>
          </div>

          {/* Right Side: Cover Image Uploader & Live Preview */}
          <div className="md:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Cover Image
            </label>

            {/* Drag & Drop Box */}
            <div className="relative flex-1 border-2 border-dashed border-slate-200 hover:border-indigo-400 rounded-xl transition-all bg-slate-50/50 hover:bg-indigo-50/20 flex flex-col items-center justify-center p-4 text-center cursor-pointer group min-h-[180px]">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
              />

              {imagePreview ? (
                <div className="relative w-full h-full rounded-lg overflow-hidden flex items-center justify-center bg-slate-900 group">
                  <img
                    src={imagePreview}
                    alt="Cover preview"
                    className="w-full h-full object-cover group-hover:opacity-75 transition"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition bg-slate-900/40 text-white text-xs font-medium">
                    Click or Drag to replace
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2 group-hover:scale-110 transition">
                    <Upload className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-slate-700">
                    Upload Banner Image
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    PNG, JPG or WEBP up to 5MB
                  </p>
                </div>
              )}
            </div>

            {/* Live Card Preview Sub-section */}
            <div className="mt-4 pt-3 border-t border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Card Preview
              </span>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center gap-3">
                <div className="w-12 h-12 bg-slate-200 rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
                  {imagePreview ? (
                    <img src={imagePreview} alt="thumb" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-5 h-5 text-slate-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 truncate">
                    {product.title || 'Untitled Codebase'}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {product.description || 'No description provided.'}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold text-indigo-600">
                    {product.amount ? `${product.currency === 'USD' ? '$' : product.currency}${product.amount}` : '$0.00'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}