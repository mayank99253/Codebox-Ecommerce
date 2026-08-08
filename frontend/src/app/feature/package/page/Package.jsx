import React, { useState, useEffect } from 'react';
import { usePackage } from '../hook/usePackage';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useOrder } from '../../order/hook/useOrder';

const PackageCart = () => {
    const { allProduct, loading } = useSelector((s) => s.package);
    const { handleGetPackage } = usePackage();
    const { handleCheckoutCart } = useOrder();

    useEffect(() => {
        handleGetPackage();
    }, [handleGetPackage]);

    const packageData = allProduct || null;

    // Extract items array safely from package prop
    const items = packageData?.items || [];

    // Track checked state by item ID: { [itemId]: boolean }
    const [selectedItemIds, setSelectedItemIds] = useState(() => {
        // Select all items by default
        const initial = {};
        items.forEach((item) => {
            initial[item._id] = true;
        });
        return initial;
    });

    // Toggle individual item selection
    const handleToggleSelect = (itemId) => {
        setSelectedItemIds((prev) => ({
            ...prev,
            [itemId]: !prev[itemId],
        }));
    };

    // Toggle select all / deselect all
    const handleToggleAll = () => {
        const allSelected = items.every((item) => selectedItemIds[item._id]);
        const updated = {};
        items.forEach((item) => {
            updated[item._id] = !allSelected;
        });
        setSelectedItemIds(updated);
    };

    // Filter selected items from the original payload
    const selectedItems = items.filter((item) => selectedItemIds[item._id]);

    // Calculate total price based on selected items & quantities
    const totalAmount = selectedItems.reduce((acc, item) => {
        const price = item.product?.price?.amount || 0;
        return acc + price * item.quantity;
    }, 0);

    // Currency string (defaults to USD if empty)
    const currency = items[0]?.product?.price?.currency || 'INR';

    // Handler for buying selected products
    const handlePurchase = async () => {
        await handleCheckoutCart();
    };

    return (
        <div className="bg-[#0C0906] text-white min-h-screen max-w-full py-5 px-5 selection:bg-amber-500 selection:text-white">
            <div className="max-w-6xl mx-auto p-4 md:p-6 bg-[#0C0906] min-h-screen">
                {/* Header Navigation */}
                <div className="flex justify-between bg-[#16120e] mb-6 items-center rounded-2xl px-6 py-3 border border-amber-500/20 shadow-xl">
                    <h1 className="text-xl md:text-2xl font-bold text-white">Your Cart Package</h1>
                    <Link
                        to={'/'}
                        className="text-zinc-300 hover:text-white px-3.5 py-2 flex bg-zinc-800/80 hover:bg-zinc-700 rounded-xl items-center gap-2 w-fit text-sm transition border border-zinc-700/50"
                    >
                        <ArrowLeft size={16} /> Back to Shop
                    </Link>
                </div>

                {/* Main Grid: Left side Checkout Panel, Right side Product List */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* LEFT COLUMN: Purchase Panel */}
                    <div className="md:col-span-1">
                        <div className="sticky top-6 bg-[#16120e] p-6 rounded-2xl border border-amber-500/20 shadow-xl space-y-4">
                            <h2 className="text-lg font-bold text-white mb-4">Package Summary</h2>

                            <div className="space-y-3 border-b border-zinc-800/80 pb-4 text-sm text-zinc-400">
                                <div className="flex justify-between items-center">
                                    <span>Selected Items:</span>
                                    <span className="font-semibold text-white">
                                        {selectedItems.length} / {items.length}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center pt-2">
                                    <span>Total Amount:</span>
                                    <span className="text-xl font-bold text-amber-500">
                                        {currency} {totalAmount.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            {/* Purchase Action Button */}
                            <button
                                onClick={handlePurchase}
                                disabled={selectedItems.length === 0}
                                className={`w-full mt-4 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer ${
                                    selectedItems.length > 0
                                        ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-lg shadow-amber-600/20 active:scale-[0.98]'
                                        : 'bg-zinc-800/80 text-zinc-500 cursor-not-allowed border border-zinc-700/40'
                                }`}
                            >
                                {selectedItems.length > 0
                                    ? `Buy Selected (${selectedItems.length})`
                                    : 'Select Items to Buy'}
                            </button>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Items List */}
                    <div className="md:col-span-2 space-y-4">
                        {/* List Header & Select All Controls */}
                        <div className="flex justify-between items-center bg-[#16120e] px-5 py-3.5 rounded-xl border border-amber-500/20">
                            <label className="flex items-center gap-2.5 cursor-pointer text-sm font-medium text-zinc-300 hover:text-white transition">
                                <input
                                    type="checkbox"
                                    checked={items.length > 0 && items.every((i) => selectedItemIds[i._id])}
                                    onChange={handleToggleAll}
                                    className="w-4 h-4 rounded accent-amber-500 cursor-pointer focus:ring-amber-500/40"
                                />
                                Select All Products
                            </label>
                        </div>

                        {/* Product Items Loop */}
                        {items.map((item) => {
                            const { product } = item;
                            const isChecked = !!selectedItemIds[item._id];

                            return (
                                <div
                                    key={item._id}
                                    className={`flex gap-4 p-4 rounded-2xl border transition-all bg-[#16120e] ${
                                        isChecked
                                            ? 'border-amber-500/60 ring-1 ring-amber-500/40 shadow-lg shadow-amber-500/5'
                                            : 'border-zinc-800/80 hover:border-zinc-700'
                                    }`}
                                >
                                    {/* Selection Checkbox */}
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={isChecked}
                                            onChange={() => handleToggleSelect(item._id)}
                                            className="w-5 h-5 rounded accent-amber-500 focus:ring-amber-500/40 cursor-pointer"
                                        />
                                    </div>

                                    {/* Product Cover Image */}
                                    <img
                                        src={product.coverImage}
                                        alt={product.title}
                                        className="w-24 h-24 object-cover rounded-xl border border-zinc-800 shrink-0 bg-black"
                                    />

                                    {/* Product Details */}
                                    <div className="flex-1 flex flex-col justify-between min-w-0">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[11px] font-semibold px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded-md border border-amber-500/20">
                                                    {product.category}
                                                </span>
                                            </div>
                                            <h3 className="font-semibold text-white text-base mt-1.5 truncate">
                                                {product.title}
                                            </h3>
                                            <p className="text-xs text-zinc-400 truncate mt-0.5">
                                                {product.description}
                                            </p>
                                        </div>

                                        {/* Seller Info & Pricing */}
                                        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-zinc-800/80">
                                            <div className="flex items-center gap-2 min-w-0">
                                                <img
                                                    src={product.seller?.profileImage}
                                                    alt={product.seller?.brandName}
                                                    className="w-5 h-5 rounded-full object-cover shrink-0 border border-zinc-700"
                                                />
                                                <span className="text-xs text-zinc-300 font-medium truncate">
                                                    {product.seller?.brandName}
                                                </span>
                                            </div>

                                            <div className="text-right shrink-0">
                                                <span className="text-xs text-zinc-400 mr-2">
                                                    Qty: {item.quantity}
                                                </span>
                                                <span className="font-bold text-amber-500 text-sm">
                                                    {product.price?.currency} {product.price?.amount}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PackageCart;