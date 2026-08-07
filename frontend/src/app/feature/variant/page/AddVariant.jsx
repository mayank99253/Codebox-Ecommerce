import React, { useState, useRef } from 'react';
import {
    UploadCloud,
    Image as ImageIcon,
    Video,
    Link as LinkIcon,
    X,
    CheckCircle2,
    Layers,
    ArrowLeft,
    Loader2,
} from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useVariant } from '../hook/useVariant';
import { useSelector } from 'react-redux';

export default function AddVariants() {
    const { handleAddVariant, handleUploadDemoVideo } = useVariant();
    const navigate = useNavigate();

    const { loading } = useSelector((state) => state.variant);
    const { productId } = useParams();

    const [images, setImages] = useState([]); // { file, preview }
    const [demoLink, setDemoLink] = useState('');
    const [videoFile, setVideoFile] = useState(null);
    const [imagesSaved, setImagesSaved] = useState(false);
    const [videoSaved, setVideoSaved] = useState(false);

    const imageInputRef = useRef(null);
    const videoInputRef = useRef(null);

    const handleImageSelect = (e) => {
        const files = Array.from(e.target.files || []);
        const remainingSlots = 5 - images.length;
        const next = files.slice(0, remainingSlots).map((file) => ({
            file,
            preview: URL.createObjectURL(file),
        }));
        setImages((prev) => [...prev, ...next]);
        e.target.value = '';
    };

    const removeImage = (idx) => {
        setImages((prev) => prev.filter((_, i) => i !== idx));
    };

    const handleVideoSelect = (e) => {
        const file = e.target.files?.[0];
        if (file) setVideoFile(file);
        e.target.value = '';
    };

    const handleSaveImages = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        images.forEach((img) => {
            formData.append('images', img.file);
        });
        formData.append('demoLink', demoLink);

        const res = await handleAddVariant(productId, formData);
        if (res) {
            setImagesSaved(true);
            navigate("/dashboard/products");
        }
    };

    const handleSaveVideo = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('video', videoFile);

        const res = await handleUploadDemoVideo(productId, formData);
        if (res) {
            setVideoSaved(true);
            navigate("/dashboard/products");
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-16 text-amber-50/90 font-sans">
            {/* Header */}
            <div className="flex items-center gap-3 pb-2 border-b border-amber-900/20">
                <Link 
                    to='/dashboard/products' 
                    className="p-2 rounded-lg text-amber-200/40 hover:text-amber-200 hover:bg-amber-500/10 transition border border-transparent hover:border-amber-500/20"
                >
                    <ArrowLeft className="w-4 h-4" />
                </Link>
                <div>
                    <h2 className="text-2xl font-bold text-amber-100 tracking-tight flex items-center gap-2">
                        Add Variant
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
                            <Layers className="w-3 h-3" />
                            Step-based
                        </span>
                    </h2>
                    <p className="text-amber-200/50 text-sm mt-0.5">
                        Add preview images and an optional demo video for this product.
                    </p>
                </div>
            </div>

            {/* Step 1 — Images + Demo Link */}
            <div className="bg-[#16120e] rounded-2xl border border-amber-900/20 shadow-xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-amber-500 text-neutral-950 text-xs font-bold flex items-center justify-center shadow-sm shadow-amber-500/20">
                            1
                        </div>
                        <h3 className="text-base font-bold text-amber-100">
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

                <form onSubmit={handleSaveImages} className="space-y-4">
                    {/* Image dropzone */}
                    <div>
                        <label className="text-xs font-semibold text-amber-200/50 uppercase tracking-wide">
                            Images ({images.length}/5)
                        </label>
                        <div className="mt-2 grid grid-cols-3 sm:grid-cols-5 gap-3">
                            {images.map((img, idx) => (
                                <div
                                    key={idx}
                                    className="relative aspect-square rounded-xl overflow-hidden border border-amber-900/30 bg-[#100d0a] group"
                                >
                                    <img
                                        src={img.preview}
                                        alt={`preview-${idx}`}
                                        className="w-full h-full object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(idx)}
                                        className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#0C0906]/80 text-amber-100 hover:bg-rose-500 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                                    >
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            ))}

                            {images.length < 5 && (
                                <button
                                    type="button"
                                    onClick={() => imageInputRef.current?.click()}
                                    className="aspect-square rounded-xl border-2 border-dashed border-amber-900/30 hover:border-amber-500/50 bg-[#100d0a] hover:bg-amber-500/5 flex flex-col items-center justify-center gap-1 text-amber-200/40 hover:text-amber-400 transition-colors"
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
                            onChange={handleImageSelect}
                        />
                        <p className="text-xs text-amber-200/40 mt-2">
                            JPEG, PNG or WEBP · up to 5MB each · max 5 images
                        </p>
                    </div>

                    {/* Demo link */}
                    <div>
                        <label className="text-xs font-semibold text-amber-200/50 uppercase tracking-wide">
                            Demo Link <span className="text-amber-200/30 normal-case font-medium">(optional)</span>
                        </label>
                        <div className="relative mt-2">
                            <LinkIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-200/40" />
                            <input
                                type="url"
                                value={demoLink}
                                onChange={(e) => setDemoLink(e.target.value)}
                                placeholder="https://your-live-demo.com"
                                className="w-full bg-[#100d0a] border border-amber-900/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-amber-100 placeholder-amber-200/30 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500/50 transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end pt-1">
                        <button
                            type="submit"
                            disabled={images.length === 0 || loading}
                            className="bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/10 flex items-center gap-2 transition-all disabled:bg-[#100d0a] disabled:text-amber-200/30 disabled:border disabled:border-amber-900/20 disabled:shadow-none"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                'Save Images'
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Step 2 — Demo Video */}
            <div className="bg-[#16120e] rounded-2xl border border-amber-900/20 shadow-xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-[#100d0a] text-amber-400 border border-amber-900/30 text-xs font-bold flex items-center justify-center">
                            2
                        </div>
                        <h3 className="text-base font-bold text-amber-100">
                            Demo Video <span className="text-amber-200/40 font-medium text-sm">(optional)</span>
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
                        className="w-full rounded-xl border-2 border-dashed border-amber-900/30 hover:border-amber-500/50 bg-[#100d0a] hover:bg-amber-500/5 flex flex-col items-center justify-center gap-2 text-amber-200/40 hover:text-amber-400 transition-colors py-10"
                    >
                        <Video className="w-6 h-6" />
                        <span className="text-sm font-semibold">Click to upload demo video</span>
                        <span className="text-xs text-amber-200/40">MP4, WEBM or MOV · up to 50MB</span>
                    </button>
                ) : (
                    <div className="flex items-center justify-between bg-[#100d0a] border border-amber-900/30 rounded-xl px-4 py-3">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0">
                                <Video className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-sm font-medium text-amber-100 truncate">
                                    {videoFile.name}
                                </p>
                                <p className="text-xs text-amber-200/40">
                                    {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setVideoFile(null)}
                            className="p-1.5 text-amber-200/40 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition shrink-0"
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

                <div className="flex justify-end pt-1">
                    <button
                        type="button"
                        onClick={handleSaveVideo}
                        disabled={!videoFile || loading}
                        className="bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/10 flex items-center gap-2 transition-all disabled:bg-[#100d0a] disabled:text-amber-200/30 disabled:border disabled:border-amber-900/20 disabled:shadow-none"
                    >
                        {loading ? (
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

            {/* Finish Callout */}
            {imagesSaved && (
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-center gap-3">
                    <ImageIcon className="w-5 h-5 text-amber-400 shrink-0" />
                    <p className="text-sm text-amber-200">
                        Images are saved. Demo video is optional — you can finish now or add it above.
                    </p>
                </div>
            )}
        </div>
    );
}