import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Search,
    Plus,
    MoreVertical,
    Edit,
    Trash2,
    Layers,
    Code2,
    IndianRupee,
    Upload,
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { useProduct } from '../hook/useProduct';

export default function MyProducts() {
    const { allProduct } = useSelector((s) => s.product);

    const { handleGetAllProduct } = useProduct();
    useEffect(() => {
        handleGetAllProduct();
    }, [handleGetAllProduct]);

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    // State to track active dropdown menu
    const [openDropdownId, setOpenDropdownId] = useState(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.action-menu-container')) {
                setOpenDropdownId(null);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const toggleDropdown = (productId) => {
        setOpenDropdownId(prev => prev === productId ? null : productId);
    };

    const handleDelete = (productId) => {
        setOpenDropdownId(null);
        console.log('Delete product with ID:', productId);
    };

    // Filter products based on search & category
    const filteredProducts = allProduct.filter((product) => {
        const matchesSearch =
            product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory =
            selectedCategory === 'All' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-6 text-amber-50/90 font-sans">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-amber-900/20">
                <div>
                    <h2 className="text-2xl font-bold text-amber-100 tracking-tight flex items-center gap-2">
                        My Code Assets <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">{allProduct.length} Items</span>
                    </h2>
                    <p className="text-amber-200/50 text-sm mt-0.5">
                        Manage your full-stack templates, scripts, and software listings.
                    </p>
                </div>
                <Link to='/create-product' className="bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm px-4 py-2 rounded-xl shadow-lg shadow-amber-500/10 flex items-center gap-2 transition-all">
                    <Plus className="w-4 h-4" />
                    Create Product
                </Link>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#16120e] p-4 rounded-2xl border border-amber-900/20 shadow-xl">
                {/* Search Field */}
                <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-200/40" />
                    <input
                        type="text"
                        placeholder="Search listings by title or stack..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-[#100d0a] border border-amber-900/30 rounded-xl pl-10 pr-4 py-2 text-sm text-amber-100 placeholder-amber-200/30 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500/50 transition-all"
                    />
                </div>

                {/* Category Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                    {['All', 'Full Stack', 'Frontend', 'Backend'].map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${selectedCategory === category
                                ? 'bg-amber-500 text-neutral-950 font-bold shadow-sm'
                                : 'bg-[#100d0a] text-amber-200/60 hover:bg-amber-500/10 hover:text-amber-100 border border-amber-900/20'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product List Table */}
            {filteredProducts.length > 0 ? (
                <div className="bg-[#16120e] rounded-2xl border border-amber-900/20 shadow-xl">
                    <div className="overflow-x-visible">
                        <table className="w-full text-left text-sm text-amber-100/70">
                            <thead className="bg-[#100d0a] text-xs font-semibold uppercase text-amber-200/40 border-b border-amber-900/20">
                                <tr>
                                    <th className="px-6 py-4">Product</th>
                                    <th className="px-6 py-4">Category</th>
                                    <th className="px-6 py-4">Price</th>
                                    <th className="px-6 py-4">Sales</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-amber-900/10">
                                {filteredProducts.map((product) => {
                                    const productId = product._id || product.id;
                                    return (
                                        <tr key={productId} className="hover:bg-amber-500/5 transition-colors">
                                            {/* Product Name & Image */}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={product.coverImage}
                                                        alt={product.title}
                                                        className="w-12 h-12 rounded-xl object-cover border border-amber-900/30 bg-[#100d0a] shrink-0"
                                                    />
                                                    <div className="max-w-xs sm:max-w-md">
                                                        <p className="font-bold text-amber-100 truncate hover:text-amber-400 transition-colors cursor-pointer">
                                                            {product.title}
                                                        </p>
                                                        <p className="text-xs text-amber-200/50 truncate mt-0.5">
                                                            {product.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Category Tag */}
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-[#100d0a] text-amber-300 border border-amber-900/30">
                                                    <Code2 className="w-3 h-3 text-amber-400" />
                                                    {product.category}
                                                </span>
                                            </td>

                                            {/* Price */}
                                            <td className="px-6 py-4 font-bold text-amber-100 flex justify-center mt-2 items-center">
                                                {product.price?.currency === 'INR' ? <IndianRupee size={16} /> : ""} {product.price?.amount}
                                            </td>

                                            {/* Sales Count */}
                                            <td className="px-6 py-4">
                                                <span className="font-semibold text-amber-100">{product.sales}</span>
                                                <span className="text-xs text-amber-200/40 block">downloads</span>
                                            </td>

                                            {/* Status Badge */}
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${product.hasVariants === true
                                                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                                        : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                                                        }`}
                                                >
                                                    {product.hasVariants ? "Active" : "Deactive"}
                                                </span>
                                            </td>

                                            {/* Action Menu Dropdown */}
                                            <td className="px-6 py-4 text-right relative">
                                                <div className="inline-block text-left action-menu-container">
                                                    <button
                                                        onClick={() => toggleDropdown(productId)}
                                                        className="p-2 text-amber-200/40 hover:text-amber-200 hover:bg-amber-500/10 rounded-lg transition"
                                                    >
                                                        <MoreVertical className="w-4 h-4" />
                                                    </button>

                                                    {openDropdownId === productId && (
                                                        <div className="absolute right-6 mt-1 w-44  bg-[#16120e] rounded-xl shadow-2xl border border-amber-900/30 z-{100} py-1 text-left">
                                                            {/* Add Variants */}
                                                            <Link
                                                                to={`/dashboard/add-variants/${productId}`}
                                                                className="flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-amber-200/70 hover:bg-amber-500/10 hover:text-amber-100 transition-colors"
                                                            >
                                                                <Layers className="w-3.5 h-3.5" />
                                                                Add Variants
                                                            </Link>

                                                            <Link
                                                                to={`/dashboard/upload-product/${productId}`}
                                                                className="flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-amber-200/70 hover:bg-amber-500/10 hover:text-amber-100 transition-colors"
                                                            >
                                                                <Upload className="w-3.5 h-3.5" />
                                                                Upload Product file/folder
                                                            </Link>

                                                            {/* Edit Product */}
                                                            <Link
                                                                to={`/dashboard/edit-details/${productId}`}
                                                                className="flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-amber-200/70 hover:bg-amber-500/10 hover:text-amber-100 transition-colors"
                                                            >
                                                                <Edit className="w-3.5 h-3.5" />
                                                                Edit Product
                                                            </Link>

                                                            {/* Delete Product */}
                                                            <button
                                                                onClick={() => handleDelete(productId)}
                                                                className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition-colors border-t border-amber-900/20"
                                                            >
                                                                <Trash2 className="w-3.5 h-3.5" />
                                                                Delete Product
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                /* Empty State */
                <div className="bg-[#16120e] rounded-2xl border border-amber-900/20 p-12 text-center">
                    <div className="w-12 h-12 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Code2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-amber-100">No product listings found</h3>
                    <p className="text-xs text-amber-200/50 mt-1 max-w-sm mx-auto">
                        Try tweaking your search query or publish a new code product to start receiving orders.
                    </p>
                </div>
            )}
        </div>
    );
}