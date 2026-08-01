import React, { useState } from 'react';
import {
    Store,
    Upload,
    Image as ImageIcon,
    UserCheck,
    ArrowRight,
    CheckCircle2,
    AlertCircle,
    Loader2,
    X
} from 'lucide-react';
import { useSeller } from '../hook/useSeller.js';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function SellerRegistration() {

    const { handleSellerRegister } = useSeller()
    const { isSellerSigning ,loading  , seller} = useSelector((state) => state.seller)

    const navigate = useNavigate();

    // Form State
    const [brandName, setBrandName] = useState('');
    const [description, setDescription] = useState('');

    // Image File States
    const [profileImage, setProfileImage] = useState(null);
    const [profilePreview, setProfilePreview] = useState(null);

    const [bannerImage, setBannerImage] = useState(null);
    const [bannerPreview, setBannerPreview] = useState(null);

    // UI States
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    // Handle Profile Image Selection
    const handleProfileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                setErrorMessage('Please upload a valid image file for profile image.');
                return;
            }
            setProfileImage(file);
            setProfilePreview(URL.createObjectURL(file));
            setErrorMessage('');
        }
    };

    // Handle Banner Image Selection
    const handleBannerChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                setErrorMessage('Please upload a valid image file for banner image.');
                return;
            }
            setBannerImage(file);
            setBannerPreview(URL.createObjectURL(file));
            setErrorMessage('');
        }
    };

    // Remove Handlers
    const removeProfile = () => {
        setProfileImage(null);
        setProfilePreview(null);
    };

    const removeBanner = () => {
        setBannerImage(null);
        setBannerPreview(null);
    };

    // Handle Form Submission using FormData
    const handleSubmit = async (e) => {
        e.preventDefault();

        setErrorMessage('');
        const formData = new FormData();
        formData.append('brandName', brandName);
        formData.append('description', description);
        formData.append('profileImageBuffer', profileImage);
        formData.append('bannerImageBuffer', bannerImage);

        const res = await handleSellerRegister(formData)
        if(res) navigate('/dashboard')
        

    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex items-center justify-center p-4 md:p-8">
            <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-10">

                {/* Header Section */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 mb-3">
                        <Store className="w-6 h-6" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                        Register as a Seller
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">
                        Set up your store details to start selling digital products on CodeBox.
                    </p>
                </div>

                {/* Notifications */}
                {errorMessage && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2.5">
                        <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
                        <span>{errorMessage}</span>
                    </div>
                )}

                {successMessage && (
                    <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
                        <span>{successMessage}</span>
                    </div>
                )}

                {/* Form Start */}
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Brand Name Input */}
                    <div>
                        <label htmlFor="brandName" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                            Brand / Store Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="brandName"
                            type="text"
                            value={brandName}
                            onChange={(e) => setBrandName(e.target.value)}
                            placeholder="e.g. Acme Code Studio"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium"
                        />
                    </div>

                    {/* Description Textarea */}
                    <div>
                        <label htmlFor="description" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                            Store Description <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            id="description"
                            rows={4}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Tell buyers what kind of code, templates, or dev tools you build..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium resize-none text-sm"
                        />
                    </div>

                    {/* File Uploads Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">

                        {/* Profile / Logo Image Upload */}
                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                                Store Logo <span className="text-red-500">*</span>
                            </label>

                            {profilePreview ? (
                                <div className="relative w-full h-40 bg-slate-100 rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center">
                                    <img src={profilePreview} alt="Profile preview" className="w-full h-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={removeProfile}
                                        className="absolute top-2 right-2 bg-slate-900/70 hover:bg-slate-900 text-white p-1.5 rounded-full transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ) : (
                                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100/80 transition-colors cursor-pointer text-center p-4">
                                    <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-full mb-2">
                                        <Upload className="w-5 h-5" />
                                    </div>
                                    <span className="text-xs font-semibold text-slate-700">Upload Logo</span>
                                    <span className="text-[11px] text-slate-400 mt-1">PNG, JPG up to 5MB</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleProfileChange}
                                        className="hidden"
                                    />
                                </label>
                            )}
                        </div>

                        {/* Banner Image Upload (Optional) */}
                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                                Store Banner <span className="text-slate-400 font-normal">(Optional)</span>
                            </label>

                            {bannerPreview ? (
                                <div className="relative w-full h-40 bg-slate-100 rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center">
                                    <img src={bannerPreview} alt="Banner preview" className="w-full h-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={removeBanner}
                                        className="absolute top-2 right-2 bg-slate-900/70 hover:bg-slate-900 text-white p-1.5 rounded-full transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ) : (
                                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100/80 transition-colors cursor-pointer text-center p-4">
                                    <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-full mb-2">
                                        <ImageIcon className="w-5 h-5" />
                                    </div>
                                    <span className="text-xs font-semibold text-slate-700">Upload Cover Banner</span>
                                    <span className="text-[11px] text-slate-400 mt-1">Recommended: 1200 x 400</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleBannerChange}
                                        className="hidden"
                                    />
                                </label>
                            )}
                        </div>

                    </div>

                    {/* Action Button */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isSellerSigning}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 px-6 rounded-xl shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isSellerSigning ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>Registering Store...</span>
                                </>
                            ) : (
                                <>
                                    <span>Complete Seller Setup</span>
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </div>

                </form>

            </div>
        </div>
    );
}