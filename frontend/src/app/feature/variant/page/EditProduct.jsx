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
    <div className="min-h-screen w-full bg-[#0C0906] text-white flex flex-col font-sans pb-16 selection:bg-amber-500 selection:text-white">

      {/* Main Content Container */}
      <main className="flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto space-y-8">
        {/* Page Title */}
        <div className="flex justify-between items-end border-b border-amber-900/40 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              Edit Product &amp; Variants
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Update listing details, primary cover artwork, images, and video media.
            </p>
          </div>

          <Link
            to="/dashboard/products"
            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white p-2 rounded-lg transition border border-zinc-700/50"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </Link>
        </div>

        {/* SECTION 1: Product Main Info Form */}
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber-500 mb-3 flex items-center gap-2">
            <Package className="w-4 h-4 text-amber-500" /> 1. Product Listing Details
          </h2>

          <form onSubmit={handleProductSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Form Fields */}
            <div className="md:col-span-7 bg-[#16120e] p-5 rounded-2xl border border-amber-500/20 shadow-xl flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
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
                      className="w-full pl-9 pr-3 py-2 bg-[#0C0906] border border-amber-500/30 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition"
                    />
                    <Package className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                    Description &amp; Stack Details
                  </label>
                  <div className="relative">
                    <textarea
                      name="description"
                      rows="4"
                      required
                      value={product.description}
                      onChange={handleInputChange}
                      placeholder="Describe core features, tech stack, dependencies, and setup instructions..."
                      className="w-full pl-9 pr-3 py-2 bg-[#0C0906] border border-amber-500/30 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition resize-none"
                    />
                    <FileText className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                  </div>
                </div>

                {/* Price & Currency */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1">
                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                      Currency
                    </label>
                    <select
                      name="currency"
                      value={product.currency}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-[#0C0906] border border-amber-500/30 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition font-medium cursor-pointer"
                    >
                      <option value="USD" className="bg-[#16120e] text-white">USD ($)</option>
                      <option value="EUR" className="bg-[#16120e] text-white">EUR (€)</option>
                      <option value="GBP" className="bg-[#16120e] text-white">GBP (£)</option>
                      <option value="JPY" className="bg-[#16120e] text-white">JPY (¥)</option>
                      <option value="INR" className="bg-[#16120e] text-white">INR (₹)</option>
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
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
                        className="w-full pl-9 pr-3 py-2 bg-[#0C0906] border border-amber-500/30 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition"
                      />
                      {product.currency === 'INR' ? (
                        <IndianRupee className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
                      ) : product.currency === 'EUR' ? (
                        <Euro className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
                      ) : product.currency === 'GBP' ? (
                        <PoundSterling className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
                      ) : product.currency === 'JPY' ? (
                        <JapaneseYen className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
                      ) : (
                        <DollarSign className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                <span className="text-xs text-zinc-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Save changes to main product
                </span>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm rounded-lg shadow-lg shadow-amber-600/20 transition-all flex items-center gap-2 cursor-pointer active:scale-[0.98]"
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
            <div className="md:col-span-5 bg-[#16120e] p-5 rounded-2xl border border-amber-500/20 shadow-xl flex flex-col">
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                Cover Image
              </label>

              <div className="relative flex-1 border-2 border-dashed border-zinc-700/80 hover:border-amber-500/60 rounded-xl transition-all bg-[#0C0906] hover:bg-amber-500/5 flex flex-col items-center justify-center p-4 text-center cursor-pointer group min-h-[180px]">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                />

                {imagePreview ? (
                  <div className="relative w-full h-full rounded-lg overflow-hidden flex items-center justify-center bg-black group">
                    <img
                      src={imagePreview}
                      alt="Cover preview"
                      className="w-full h-full object-cover group-hover:opacity-60 transition duration-300"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300 bg-black/60 text-white text-xs font-medium backdrop-blur-xs">
                      Click or Drag to replace
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mb-2 group-hover:scale-110 border border-amber-500/20 transition duration-300">
                      <Upload className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-semibold text-zinc-200">
                      Upload Banner Image
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-1">
                      PNG, JPG or WEBP up to 5MB
                    </p>
                  </div>
                )}
              </div>

              {/* Card Preview */}
              <div className="mt-4 pt-3 border-t border-zinc-800">
                <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider block mb-2">
                  Card Preview
                </span>
                <div className="bg-[#0C0906] p-3 rounded-xl border border-zinc-800 flex items-center gap-3">
                  <div className="w-12 h-12 bg-zinc-900 rounded-lg overflow-hidden shrink-0 flex items-center justify-center border border-zinc-800">
                    {imagePreview ? (
                      <img src={imagePreview} alt="thumb" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-5 h-5 text-zinc-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate">
                      {product.title || 'Untitled Codebase'}
                    </p>
                    <p className="text-[11px] text-zinc-400 truncate">
                      {product.description || 'No description provided.'}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-amber-500">
                      {product.amount ? `${product.currency === 'USD' ? '$' : product.currency} ${product.amount}` : '$0.00'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </section>

        {/* SECTION 2: Variant Media Attachments */}
        <section className="space-y-6 pt-4 border-t border-amber-900/40">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-500 flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-500" /> 2. Variant Media &amp; Links
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Step 1 — Variant Preview Images & Demo Link */}
            <div className="bg-[#16120e] rounded-2xl border border-amber-500/20 shadow-xl p-6 space-y-5 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-amber-600/20 text-amber-500 text-xs font-bold flex items-center justify-center border border-amber-500/30">
                      1
                    </div>
                    <h3 className="text-base font-bold text-white">
                      Preview Images &amp; Demo Link
                    </h3>
                  </div>
                  {imagesSaved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Saved
                    </span>
                  )}
                </div>

                {/* Image dropzone */}
                <div>
                  <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wide">
                    Images ({images.length}/5)
                  </label>
                  <div className="mt-2 grid grid-cols-3 sm:grid-cols-5 gap-3">
                    {images.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-square rounded-xl overflow-hidden border border-zinc-700/80 group bg-black"
                      >
                        <img
                          src={img.preview}
                          alt={`preview-${idx}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeVariantImage(idx)}
                          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/80 hover:bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-200 border border-zinc-700/50 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}

                    {images.length < 5 && (
                      <button
                        type="button"
                        onClick={() => imageInputRef.current?.click()}
                        className="aspect-square rounded-xl border-2 border-dashed border-zinc-700 hover:border-amber-500/60 bg-[#0C0906] hover:bg-amber-500/5 flex flex-col items-center justify-center gap-1 text-zinc-400 hover:text-amber-500 transition-all cursor-pointer"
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
                  <p className="text-xs text-zinc-500 mt-2">
                    JPEG, PNG or WEBP · up to 5MB each · max 5 images
                  </p>
                </div>

                {/* Demo link */}
                <div>
                  <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wide">
                    Demo Link <span className="text-zinc-500 normal-case font-medium">(optional)</span>
                  </label>
                  <div className="relative mt-2">
                    <LinkIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="url"
                      value={demoLink}
                      onChange={(e) => setDemoLink(e.target.value)}
                      placeholder="https://your-live-demo.com"
                      className="w-full bg-[#0C0906] border border-amber-500/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-zinc-800/80 mt-4">
                <button
                  type="button"
                  onClick={handleSaveVariantImages}
                  disabled={images.length === 0 || savingImages}
                  className="bg-amber-600 hover:bg-amber-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-amber-600/20 flex items-center gap-2 transition-all cursor-pointer"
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
            <div className="bg-[#16120e] rounded-2xl border border-amber-500/20 shadow-xl p-6 space-y-5 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-amber-600/20 text-amber-500 text-xs font-bold flex items-center justify-center border border-amber-500/30">
                      2
                    </div>
                    <h3 className="text-base font-bold text-white">
                      Demo Video <span className="text-zinc-500 font-medium text-sm">(optional)</span>
                    </h3>
                  </div>
                  {videoSaved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Saved
                    </span>
                  )}
                </div>

                {!videoFile ? (
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    className="w-full rounded-xl border-2 border-dashed border-zinc-700 hover:border-amber-500/60 bg-[#0C0906] hover:bg-amber-500/5 flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-amber-500 transition-all py-10 cursor-pointer"
                  >
                    <Video className="w-6 h-6" />
                    <span className="text-sm font-semibold text-zinc-200">Click to upload demo video</span>
                    <span className="text-xs text-zinc-500">MP4, WEBM or MOV · up to 50MB</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between bg-[#0C0906] border border-amber-500/30 rounded-xl px-4 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
                        <Video className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                          {videoFile.name}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setVideoFile(null)}
                      className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition shrink-0 cursor-pointer"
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

              <div className="flex justify-end pt-4 border-t border-zinc-800/80 mt-4">
                <button
                  type="button"
                  onClick={handleSaveVideo}
                  disabled={!videoFile || savingVideo}
                  className="bg-amber-600 hover:bg-amber-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-amber-600/20 transition-all cursor-pointer"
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