import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    Search,
    Filter,
    Plus,
    MoreVertical,
    Edit,
    Trash2,
    Layers,
    Code2,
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
    
    // State to track which product dropdown menu is active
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
        // Add your custom delete handler logic here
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
        <div className="space-y-6">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                        My Code Assets <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100">{allProduct.length} Items</span>
                    </h2>
                    <p className="text-slate-500 text-sm mt-0.5">
                        Manage your full-stack templates, scripts, and software listings.
                    </p>
                </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                {/* Search Field */}
                <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search listings by title or stack..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    />
                </div>

                {/* Category Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                    {['All', 'Full Stack', 'Frontend', 'Backend'].map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${selectedCategory === category
                                ? 'bg-indigo-600 text-white shadow-sm'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product List Table / Grid Container */}
            {filteredProducts.length > 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
                    <div className="overflow-x-visible">
                        <table className="w-full text-left text-sm text-slate-600">
                            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-400 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-4">Product</th>
                                    <th className="px-6 py-4">Category</th>
                                    <th className="px-6 py-4">Price</th>
                                    <th className="px-6 py-4">Sales</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredProducts.map((product) => {
                                    const productId = product._id || product.id;
                                    return (
                                        <tr key={productId} className="hover:bg-slate-50/80 transition-colors">
                                            {/* Product Name & Image */}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={product.coverImage}
                                                        alt={product.title}
                                                        className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                                                    />
                                                    <div className="max-w-xs sm:max-w-md">
                                                        <p className="font-bold text-slate-900 truncate hover:text-indigo-600 transition-colors cursor-pointer">
                                                            {product.title}
                                                        </p>
                                                        <p className="text-xs text-slate-500 truncate mt-0.5">
                                                            {product.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Category Tag */}
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                                                    <Code2 className="w-3 h-3 text-slate-500" />
                                                    {product.category}
                                                </span>
                                            </td>

                                            {/* Price */}
                                            <td className="px-6 py-4 font-bold text-slate-900">
                                                ${product.price?.amount}
                                            </td>

                                            {/* Sales Count */}
                                            <td className="px-6 py-4">
                                                <span className="font-semibold text-slate-800">{product.sales}</span>
                                                <span className="text-xs text-slate-400 block">downloads</span>
                                            </td>

                                            {/* Status Badge */}
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${product.hasVariants === true
                                                        ? 'bg-emerald-100 text-emerald-800'
                                                        : 'bg-amber-100 text-amber-800'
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
                                                        className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
                                                    >
                                                        <MoreVertical className="w-4 h-4" />
                                                    </button>

                                                    {openDropdownId === productId && (
                                                        <div className="absolute right-6 mt-1 w-44 bg-white rounded-xl shadow-lg border border-slate-200 z-50 py-1 text-left">
                                                            {/* 1. Edit Product */}
                                                            <Link
                                                                to={`/dashboard/edit-details/${productId}`}
                                                                className="flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
                                                            >
                                                                <Edit className="w-3.5 h-3.5" />
                                                                Edit Product
                                                            </Link>

                                                            {/* 2. Add Variants */}
                                                            <Link
                                                                to={`/dashboard/add-variants/${productId}`}
                                                                className="flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
                                                            >
                                                                <Layers className="w-3.5 h-3.5" />
                                                                Add Variants
                                                            </Link>

                                                            {/* 3. Delete Product */}
                                                            <button
                                                                onClick={() => handleDelete(productId)}
                                                                className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors border-t border-slate-100"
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
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Code2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">No product listings found</h3>
                    <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                        Try tweaking your search query or publish a new code product to start receiving orders.
                    </p>
                </div>
            )}
        </div>
    );
}