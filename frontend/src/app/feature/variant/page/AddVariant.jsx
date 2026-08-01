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
import { Link, useParams } from 'react-router-dom';
import { useVariant } from '../hook/useVariant';
import { useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";

export default function AddVariants() {

    const { handleAddVariant, handleUploadDemoVideo } = useVariant()
const navigate = useNavigate();

    const { loading } = useSelector((state) => state.variant)
    const { productId } = useParams()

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
        e.preventDefault()
        const formData = new FormData();
        images.forEach((img) => {
            formData.append('images', img.file);
        });
        formData.append('demoLink', demoLink);

        const res = await handleAddVariant(productId, formData)
       if (res) navigate("/dashboard/products");
    };

    const handleSaveVideo = async (e) => {
        e.preventDefault()
        const formData = new FormData();
        formData.append('video', videoFile);

        const res = await handleUploadDemoVideo(productId, formData)
        if (res) navigate("/dashboard/products");
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-16">
            {/* Header */}
            <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
                <Link to='/dashboard/products' className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition">
                    <ArrowLeft className="w-4 h-4" />
                </Link>
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                        Add Variant
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center gap-1">
                            <Layers className="w-3 h-3" />
                            Step-based
                        </span>
                    </h2>
                    <p className="text-slate-500 text-sm mt-0.5">
                        Add preview images and an optional demo video for this product.
                    </p>
                </div>
            </div>

            {/* Step 1 — Images + Demo Link */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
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

                <form onSubmit={handleSaveImages}>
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
                                        onClick={() => removeImage(idx)}
                                        className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                                    >
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            ))}

                            {images.length < 5 && (
                                <button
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
                            onChange={handleImageSelect}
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

                    <div className="flex justify-end pt-1">
                        <button
                            disabled={images.length === 0 || loading}
                            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-sm shadow-indigo-600/20 flex items-center gap-2 transition-all"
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
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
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

                <div className="flex justify-end pt-1">
                    <button
                        onClick={handleSaveVideo}
                        disabled={!videoFile || loading}
                        className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-sm flex items-center gap-2 transition-all"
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

            {/* Finish */}
            {imagesSaved && (
                <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 flex items-center gap-3">
                    <ImageIcon className="w-5 h-5 text-indigo-600 shrink-0" />
                    <p className="text-sm text-indigo-800">
                        Images are saved. Demo video is optional — you can finish now or add it above.
                    </p>
                </div>
            )}
        </div>
    );
}