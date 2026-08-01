import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Upload,
  Code2,
  Package,
  DollarSign,
  FileText,
  Store,
  CheckCircle2,
  Image as ImageIcon,
  ArrowLeftIcon,
  Euro,
  PoundSterling,
  JapaneseYen,
  IndianRupee,
  UploadCloud,
  Video,
  Link as LinkIcon,
  X,
  Layers,
  Loader2,
  Save,
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { useProduct } from '../../product/hook/useProduct.js';

export default function EditProduct() {
  const { id } = useParams(); // Fetch product ID from route params
  const { handleUpdateProduct, getProductById } = useProduct(); 
  const { loading, currentProduct } = useSelector((s) => s.product);

  // --- Core Product State ---
  const [product, setProduct] = useState({
    title: '',
    description: '',
    currency: 'USD',
    amount: '',
  });

  const [coverImage, setCoverImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // --- Variant Media State ---
  const [images, setImages] = useState([]); // Array of { file, preview, isExisting }
  const [demoLink, setDemoLink] = useState('');
  const [videoFile, setVideoFile] = useState(null);

  const [savingImages, setSavingImages] = useState(false);
  const [savingVideo, setSavingVideo] = useState(false);
  const [imagesSaved, setImagesSaved] = useState(false);
  const [videoSaved, setVideoSaved] = useState(false);

  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  // Prefill initial data if editing existing product
  useEffect(() => {
    if (getProductById) {
      getProductById(id);
    }
  }, [id]);

  useEffect(() => {
    if (currentProduct) {
      setProduct({
        title: currentProduct.title || '',
        description: currentProduct.description || '',
        currency: currentProduct.currency || 'USD',
        amount: currentProduct.amount || '',
      });
      if (currentProduct.coverImage) {
        setImagePreview(currentProduct.coverImage);
      }
      if (currentProduct.demoLink) {
        setDemoLink(currentProduct.demoLink);
      }
      if (currentProduct.images) {
        setImages(
          currentProduct.images.map((url) => ({
            file: null,
            preview: url,
            isExisting: true,
          }))
        );
      }
    }
  }, [currentProduct]);

  // Handle Input Changes for General Info
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  // Cover Image Selection
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Submit main Product Information
  const handleProductSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', product.title);
    formData.append('description', product.description);
    formData.append('currency', product.currency);
    formData.append('amount', product.amount);
    if (coverImage) {
      formData.append('coverImageFile', coverImage);
    }

    if (handleUpdateProduct) {
      await handleUpdateProduct(id, formData);
    }
  };

  // Variant Image Operations
  const handleVariantImageSelect = (e) => {
    const files = Array.from(e.target.files || []);
    const remainingSlots = 5 - images.length;
    const next = files.slice(0, remainingSlots).map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      isExisting: false,
    }));
    setImages((prev) => [...prev, ...next]);
    e.target.value = '';
  };

  const removeVariantImage = (idx) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSaveVariantImages = () => {
    setSavingImages(true);
    // Add API logic for saving variant images/demo link
    setTimeout(() => {
      setSavingImages(false);
      setImagesSaved(true);
    }, 900);
  };

  // Variant Video Operations
  const handleVideoSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) setVideoFile(file);
    e.target.value = '';
  };

  const handleSaveVideo = () => {
    setSavingVideo(true);
    // Add API logic for uploading variant video
    setTimeout(() => {
      setSavingVideo(false);
      setVideoSaved(true);
    }, 900);
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-800 flex flex-col font-sans pb-16">
      {/* Top Navbar Header */}
      <header className="h-14 border-b border-slate-200 bg-white px-6 flex items-center justify-between shrink-0 sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <Link to="/dashboard/products" className="bg-slate-100 hover:bg-slate-200 text-slate-600 p-1.5 rounded-lg transition">
            <ArrowLeftIcon className="w-4 h-4" />
          </Link>
          <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
            <Code2 className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900">
            Code<span className="text-indigo-600">Box</span>
          </span>
          <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-medium ml-2 border border-indigo-100">
            Edit Mode
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
            <Store className="w-4 h-4 text-slate-500" />
            <span className="text-xs font-semibold text-slate-700">DevCraft Studio</span>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto space-y-8">
        
        {/* Page Title */}
        <div className="flex justify-between items-end border-b border-slate-200 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              Edit Product & Variants
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Update listing details, primary cover artwork, images, and video media.
            </p>
          </div>
        </div>

        {/* SECTION 1: Product Main Info Form */}
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <Package className="w-4 h-4" /> 1. Product Listing Details
          </h2>
          
          <form onSubmit={handleProductSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Form Fields */}
            <div className="md:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                {/* Title */}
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
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Save changes to main product
                </span>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-sm shadow-indigo-200 transition-all flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" /> Save Product Details
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Cover Image Upload & Card Preview */}
            <div className="md:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Cover Image
              </label>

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

              {/* Card Preview */}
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
                      {product.amount ? `${product.currency === 'USD' ? '$' : product.currency} ${product.amount}` : '$0.00'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </section>

        {/* SECTION 2: Variant Media Attachments */}
        <section className="space-y-6 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Layers className="w-4 h-4" /> 2. Variant Media & Links
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Step 1 — Variant Preview Images & Demo Link */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                      1
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      Preview Images &amp; Demo Link
                    </h3>
                  </div>
                  {imagesSaved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Saved
                    </span>
                  )}
                </div>

                {/* Image dropzone */}
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Images ({images.length}/5)
                  </label>
                  <div className="mt-2 grid grid-cols-3 sm:grid-cols-5 gap-3">
                    {images.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 group"
                      >
                        <img
                          src={img.preview}
                          alt={`preview-${idx}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeVariantImage(idx)}
                          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}

                    {images.length < 5 && (
                      <button
                        type="button"
                        onClick={() => imageInputRef.current?.click()}
                        className="aspect-square rounded-xl border-2 border-dashed border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/50 flex flex-col items-center justify-center gap-1 text-slate-400 hover:text-indigo-500 transition-colors"
                      >
                        <UploadCloud className="w-5 h-5" />
                        <span className="text-[10px] font-semibold">Add</span>
                      </button>
                    )}
                  </div>
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    className="hidden"
                    onChange={handleVariantImageSelect}
                  />
                  <p className="text-xs text-slate-400 mt-2">
                    JPEG, PNG or WEBP · up to 5MB each · max 5 images
                  </p>
                </div>

                {/* Demo link */}
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Demo Link <span className="text-slate-300 normal-case font-medium">(optional)</span>
                  </label>
                  <div className="relative mt-2">
                    <LinkIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="url"
                      value={demoLink}
                      onChange={(e) => setDemoLink(e.target.value)}
                      placeholder="https://your-live-demo.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-100 mt-4">
                <button
                  type="button"
                  onClick={handleSaveVariantImages}
                  disabled={images.length === 0 || savingImages}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-sm flex items-center gap-2 transition-all"
                >
                  {savingImages ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save Variant Media'
                  )}
                </button>
              </div>
            </div>

            {/* Step 2 — Demo Video */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-slate-800 text-white text-xs font-bold flex items-center justify-center">
                      2
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      Demo Video <span className="text-slate-400 font-medium text-sm">(optional)</span>
                    </h3>
                  </div>
                  {videoSaved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Saved
                    </span>
                  )}
                </div>

                {!videoFile ? (
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    className="w-full rounded-xl border-2 border-dashed border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/50 flex flex-col items-center justify-center gap-2 text-slate-400 hover:text-indigo-500 transition-colors py-10"
                  >
                    <Video className="w-6 h-6" />
                    <span className="text-sm font-semibold">Click to upload demo video</span>
                    <span className="text-xs text-slate-400">MP4, WEBM or MOV · up to 50MB</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                        <Video className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-800 truncate">
                          {videoFile.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setVideoFile(null)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  className="hidden"
                  onChange={handleVideoSelect}
                />
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-100 mt-4">
                <button
                  type="button"
                  onClick={handleSaveVideo}
                  disabled={!videoFile || savingVideo}
                  className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-sm flex items-center gap-2 transition-all"
                >
                  {savingVideo ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    'Save Video'
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}