import React, { useState } from 'react';
import { usePackage } from '../hook/usePackage';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PackageCart = () => {

    const { allProduct, loading } = useSelector((s) => s.package)
    const { handleGetPackage } = usePackage()

    useEffect(() => {
        handleGetPackage()
    }, [handleGetPackage])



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
    const currency = items[0]?.product?.price?.currency || 'USD';

    // Handler for buying selected products
    const handlePurchase = () => {
        const payload = {
            packageId: packageData._id,
            userId: packageData.user,
            selectedItems: selectedItems.map((item) => ({
                itemId: item._id,
                productId: item.product._id,
                title: item.product.title,
                quantity: item.quantity,
                price: item.product.price,
            })),
            totalAmount,
            currency,
        };

        console.log('Purchasing Payload:', payload);
        alert(`Proceeding to checkout for ${selectedItems.length} item(s) totaling ${currency} ${totalAmount}`);
    };

    return (
        <div className='bg-slate-50 min-h-screen max-w-full py-5 px-5'>
            <div className="max-w-6xl mx-auto p-6 bg-slate-50 min-h-screen">
                <div className='flex justify-between bg-white mb-4 items-center rounded-lg px-4'>
                    <h1 className="text-2xl px-2 py-1 mt-2 rounded-lg font-bold text-slate-800 mb-6">Your Cart Package</h1>
                    <Link to={'/'} className='text-white mt-2 px-3 py-2 flex bg-slate-800 rounded-lg items-center gap-2 w-fit mb-4'>
                        <ArrowLeft size={12} /> Back to Shop
                    </Link>
                </div>
                {/* Main Grid: Left side Checkout Panel, Right side Product List */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* LEFT COLUMN: Purchase Panel */}
                    <div className="md:col-span-1">
                        <div className="sticky top-6 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h2 className="text-lg font-semibold text-slate-800 mb-4">Package Summary</h2>

                            <div className="space-y-3 border-b border-slate-100 pb-4 text-sm text-slate-600">
                                <div className="flex justify-between">
                                    <span>Selected Items:</span>
                                    <span className="font-semibold text-slate-800">{selectedItems.length} / {items.length}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span>Total Amount:</span>
                                    <span className="text-xl font-bold text-slate-900">
                                        {currency} {totalAmount.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            {/* Purchase Action Button */}
                            <button
                                onClick={handlePurchase}
                                disabled={selectedItems.length === 0}
                                className={`w-full mt-6 py-3 px-4 rounded-lg font-medium text-white shadow-sm transition-all ${selectedItems.length > 0
                                    ? 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98]'
                                    : 'bg-slate-300 cursor-not-allowed'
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
                        <div className="flex justify-between items-center bg-white px-4 py-3 rounded-lg border border-slate-200">
                            <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={items.length > 0 && items.every((i) => selectedItemIds[i._id])}
                                    onChange={handleToggleAll}
                                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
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
                                    className={`flex gap-4 p-4 rounded-xl border transition-all bg-white ${isChecked ? 'border-blue-500 ring-1 ring-blue-500' : 'border-slate-200'
                                        }`}
                                >
                                    {/* Selection Checkbox */}
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={isChecked}
                                            onChange={() => handleToggleSelect(item._id)}
                                            className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                                        />
                                    </div>

                                    {/* Product Cover Image */}
                                    <img
                                        src={product.coverImage}
                                        alt={product.title}
                                        className="w-24 h-24 object-cover rounded-lg border border-slate-100 flex-shrink-0"
                                    />

                                    {/* Product Details */}
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                                                    {product.category}
                                                </span>
                                            </div>
                                            <h3 className="font-semibold text-slate-800 text-base mt-1 line-clamp-1">
                                                {product.title}
                                            </h3>
                                            <p className="text-sm text-slate-500 line-clamp-1">{product.description}</p>
                                        </div>

                                        {/* Seller Info & Pricing */}
                                        <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
                                            <div className="flex items-center gap-2">
                                                <img
                                                    src={product.seller?.profileImage}
                                                    alt={product.seller?.brandName}
                                                    className="w-5 h-5 rounded-full object-cover"
                                                />
                                                <span className="text-xs text-slate-600 font-medium">
                                                    {product.seller?.brandName}
                                                </span>
                                            </div>

                                            <div className="text-right">
                                                <span className="text-xs text-slate-400 mr-2">Qty: {item.quantity}</span>
                                                <span className="font-bold text-slate-900">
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