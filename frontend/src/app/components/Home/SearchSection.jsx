import React from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Search, Package, ArrowRight, Tag, ArrowLeft } from 'lucide-react';
import { useFeature } from '../../feature/feature/hook/useFeature';
import ProductLoader from '../loaders/ProductLoader';

const SearchProductPage = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const navigate = useNavigate();

    // Retrieve products from Redux
    const { allProductsLoading, allProducts, productLoading } = useSelector((s) => s.feature);
    const { handleGetProductById } = useFeature();


    // Direct redirection to Product Detail page
    const handleProductClick = async (productId) => {
        const res = await handleGetProductById(productId);
        if (res) {
            navigate(`/product/${productId}`);
        }
    };

    const products = [...allProducts]

    // Filter products matching query
    const matchingProducts = query.trim()
        ? products.filter((prod) =>
            prod.product?.title?.toLowerCase().includes(query.toLowerCase()) ||
            prod.product?.category?.toLowerCase().includes(query.toLowerCase()) ||
            prod.product?.description?.toLowerCase().includes(query.toLowerCase())
        )
        : products;

        if(productLoading || allProductsLoading) return <ProductLoader /> 
    return (
        <div className="min-h-screen bg-[#0C0906] text-white p-6 md:p-10 font-sans">
            <div className="max-w-6xl mx-auto">
                 <div className='flex justify-end items-center'>
                    <Link
                            to="/"
                            className="bg-[#16120e] hover:bg-zinc-800 border border-amber-500/20 text-zinc-300 hover:text-white transition-colors rounded-full px-4 py-2 inline-flex items-center gap-2 text-sm font-medium mb-2 shadow-lg"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Dashboard
                        </Link>
                 </div>
                {/* Header */}
                <div className="mb-8 border-b border-white/10 pb-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-amber-50 flex items-center gap-2">
                            <Search className="w-6 h-6 text-amber-500" />
                            Search Results
                        </h1>
                        <p className="text-sm text-amber-200/60 mt-1">
                            {query ? `Showing results for "${query}"` : 'Showing all products'}
                        </p>

                    </div>
                    <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold px-3 py-1 rounded-full">
                        {matchingProducts.length} {matchingProducts.length === 1 ? 'Item' : 'Items'}
                    </span>
                </div>

                {/* Empty State */}
                {matchingProducts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-[#14100b] rounded-2xl border border-white/5 text-center">
                        <Package className="w-12 h-12 text-amber-500/40 mb-3" />
                        <h3 className="text-lg font-semibold text-amber-100/80">No items found</h3>
                        <p className="text-sm text-amber-200/50 mt-1 max-w-sm">
                            We couldn't find any products matching "{query}". Try searching with a different term.
                        </p>
                    </div>
                ) : (
                    /* Products Grid */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {matchingProducts.map((product) => (
                            <div
                                key={product.product?._id}
                                onClick={() => handleProductClick(product.product?._id)}
                                className="bg-[#14100b] hover:bg-[#18130e] border border-amber-950/30 hover:border-amber-500/40 rounded-2xl p-4 transition-all duration-200 cursor-pointer shadow-xl flex flex-col justify-between group"
                            >
                                <div>
                                    {/* Cover Image */}
                                    <div className="relative w-full h-44 rounded-xl overflow-hidden bg-black/40 mb-4 border border-white/10">
                                        <img
                                            src={product.product?.coverImage || 'https://via.placeholder.com/300'}
                                            alt={product?.product.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>

                                    {/* Category */}
                                    {product?.product?.category && (
                                        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20 font-semibold mb-2">
                                            <Tag className="w-3 h-3" />
                                            {product?.product.category}
                                        </span>
                                    )}

                                    {/* Title & Description */}
                                    <h3 className="text-base font-semibold text-amber-50 line-clamp-1 group-hover:text-amber-400 transition-colors">
                                        {product.product?.title}
                                    </h3>
                                    {product.product?.description && (
                                        <p className="text-xs text-amber-200/50 line-clamp-2 mt-1 leading-relaxed">
                                            {product.product?.description}
                                        </p>
                                    )}
                                </div>

                                {/* Price & Action */}
                                <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-4">
                                    <span className="text-lg font-bold text-amber-400">
                                        ₹{product.product?.price?.amount || 0}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-300 group-hover:translate-x-1 transition-transform">
                                        View Details
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchProductPage;