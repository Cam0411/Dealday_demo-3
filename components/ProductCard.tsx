
import React from 'react';
import { ShoppingCart, Star, Zap, Heart } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../AppContext';

interface ProductCardProps {
  product: Product;
  horizontal?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, horizontal }) => {
  const { setSelectedProduct, setCurrentPage, addToCart, wishlist, toggleWishlist } = useApp();
  const isSaved = wishlist.includes(product.id);

  const handleOpenDetail = () => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
  };

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  const renderImage = (className: string) => {
    if (product.image.startsWith('http')) {
      return <img src={product.image} alt={product.name} className={`${className} object-contain p-2`} />;
    }
    return <span className={className}>{product.image}</span>;
  };

  if (horizontal) {
    return (
      <div 
        className="bg-white dark:bg-gray-800 rounded-3xl p-4 flex gap-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all active:scale-[0.98] relative overflow-hidden"
        onClick={handleOpenDetail}
      >
        {/* Prominent Discount Badge for Horizontal view */}
        <div className="absolute top-0 left-0 z-20">
           <div className="bg-gradient-to-br from-[#FF0055] to-[#FF4D00] text-white px-3 py-1 rounded-br-[18px] text-[9px] font-black shadow-[4px_4px_10px_rgba(255,0,85,0.3)] border-r border-b border-white/20 uppercase tracking-tighter">
             Giảm {product.discountPercent}%
           </div>
        </div>

        <div className="w-24 h-24 bg-gray-50 dark:bg-gray-700 rounded-2xl flex items-center justify-center text-4xl shrink-0 overflow-hidden border border-gray-100 dark:border-gray-600">
          {renderImage("w-full h-full flex items-center justify-center")}
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-between">
           <div>
              <h3 className="text-sm font-black text-gray-900 dark:text-gray-100 truncate">{product.name}</h3>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-tight mt-1">{product.store.name} • {product.store.distance}km</p>
           </div>
           <div className="flex items-end justify-between">
              <div>
                <span className="text-sm font-black text-[#E11145] font-price">{formatPrice(product.salePrice)}</span>
                <span className="text-[10px] text-gray-300 dark:text-gray-600 line-through ml-2 font-bold">{formatPrice(product.originalPrice)}</span>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); addToCart(product, 1); }}
                className="bg-pink-50 dark:bg-pink-900/20 p-2 rounded-xl text-[#E11145] shadow-sm active:scale-90 transition-all"
              >
                <ShoppingCart size={18} />
              </button>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="product-card bg-white dark:bg-gray-800 rounded-[32px] overflow-hidden flex flex-col relative group shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-xl"
      onClick={handleOpenDetail}
    >
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
        {/* High Prominence Discount Badge */}
        <div className="relative">
           <div className="absolute inset-0 bg-[#FF0055] blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
           <div className="relative bg-gradient-to-br from-[#FF0055] to-[#FF4D00] text-white px-3 py-1.5 rounded-2xl text-[11px] font-black shadow-[0_4px_15px_rgba(255,0,85,0.5)] border border-white/40 transform -rotate-3 group-hover:rotate-0 transition-transform duration-300">
             -{product.discountPercent}%
           </div>
        </div>
        
        <button 
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
          className={`p-2.5 rounded-xl shadow-lg transition-all ${isSaved ? 'bg-red-50 dark:bg-red-900/20 text-red-500 border border-red-100 dark:border-red-900/30' : 'bg-white/90 dark:bg-gray-700/90 backdrop-blur text-gray-400 dark:text-gray-500 border border-gray-100 dark:border-gray-600'}`}
        >
          <Heart size={14} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>
      
      {product.isHotDeal && (
        <div className="absolute top-3 left-3 z-10 animate-pulse">
           <div className="bg-[#E11145] text-white p-2 rounded-xl shadow-lg flex items-center border border-white/20">
              <Zap size={14} fill="currentColor" />
           </div>
        </div>
      )}

      <div className="h-44 bg-gray-50 dark:bg-gray-700/50 flex items-center justify-center text-6xl relative overflow-hidden">
        {renderImage("w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-500 flex items-center justify-center drop-shadow-md")}
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="text-[9px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-widest mb-1.5">{product.brand}</div>
        <h3 className="text-sm font-black text-gray-800 dark:text-white line-clamp-2 mb-2 min-h-[40px] leading-tight tracking-tight">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1 mb-4">
          <Star size={12} fill="#FACC15" className="text-yellow-400" />
          <span className="text-[11px] font-black text-gray-700 dark:text-gray-300">{product.rating}</span>
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold ml-1">({product.reviewCount})</span>
        </div>

        <div className="mt-auto">
          <div className="text-[10px] text-gray-400 dark:text-gray-600 line-through mb-0.5 font-bold uppercase tracking-tighter">{formatPrice(product.originalPrice)}</div>
          <div className="flex items-center justify-between">
            <div className="text-lg font-black text-[#E11145] font-price tracking-tighter">{formatPrice(product.salePrice)}</div>
            <button 
              className="p-3 bg-pink-50 dark:bg-pink-900/30 text-[#E11145] rounded-2xl hover:bg-[#E11145] hover:text-white transition-all shadow-sm active:scale-90 border border-pink-100 dark:border-pink-900/50"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, 1);
              }}
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
