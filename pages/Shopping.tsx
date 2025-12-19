
import React, { useState } from 'react';
import { ShoppingBag, ClipboardList, ChevronLeft, ChevronRight, Clock, MapPin, Zap, TrendingUp, Sparkles, PlusCircle, ArrowLeft, MoreHorizontal, ShoppingBasket } from 'lucide-react';
import { Cart } from './Cart';
import { Orders } from './Orders';
import { useApp } from '../AppContext';
import { ProductCard } from '../components/ProductCard';

export const Shopping: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cart' | 'orders'>('cart');
  const { setCurrentPage, previousPage, wishlist, products, user, cart } = useApp();

  const handleBack = () => {
    // Luôn quay về home nếu không xác định được hoặc nếu quay lại từ các trang sâu
    // Ưu tiên quay lại trang trước đó nếu nó hợp lệ
    const validPreviousPages = ['home', 'products', 'community', 'profile', 'search', 'saved', 'store-detail'];
    if (previousPage && validPreviousPages.includes(previousPage)) {
      setCurrentPage(previousPage as any);
    } else {
      setCurrentPage('home');
    }
  };

  const savedProducts = products.filter(p => wishlist.includes(p.id)).slice(0, 4);

  return (
    <div className="min-h-screen dark:bg-gray-900 bg-[#FDFDFD] flex flex-col pb-24 transition-colors overflow-x-hidden">
      {/* Header with Improved Back Button */}
      <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl p-6 pt-12 sticky top-0 z-50 border-b border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="flex items-center justify-between mb-8">
           <div className="flex items-center gap-5">
              <button 
                onClick={handleBack} 
                className="p-3.5 bg-gray-50 dark:bg-gray-700 hover:bg-pink-50 dark:hover:bg-pink-900/20 text-gray-800 dark:text-white rounded-[20px] transition-all active:scale-90 border border-gray-100 dark:border-gray-600 shadow-sm group"
                aria-label="Quay lại"
              >
                <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <div>
                <h1 className="text-2xl font-black font-header text-gray-900 dark:text-white tracking-tighter uppercase leading-none">Đi chợ thôi!</h1>
                <div className="flex items-center gap-1.5 mt-1.5 opacity-60">
                   <div className="w-1.5 h-1.5 bg-[#E11145] rounded-full animate-pulse" />
                   <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Deal Day FMCG Marketplace</p>
                </div>
              </div>
           </div>
           
           <div className="flex gap-2">
              <button 
                onClick={() => setCurrentPage('shopping-plans')}
                className="p-3.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-[20px] active:scale-90 transition-all border border-blue-100 dark:border-blue-900/30 hover:bg-blue-100"
                title="Kế hoạch mua sắm"
              >
                <PlusCircle size={24} />
              </button>
           </div>
        </div>

        {/* Animated Tab Control - High Contrast */}
        <div className="flex bg-gray-100/80 dark:bg-gray-900/40 p-1.5 rounded-[28px] border border-gray-100 dark:border-gray-700 relative">
           <div 
             className={`absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)] bg-white dark:bg-gray-700 rounded-[22px] shadow-xl transition-transform duration-500 ease-out ${activeTab === 'orders' ? 'translate-x-full' : ''}`} 
           />
           <button 
            onClick={() => setActiveTab('cart')}
            className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-[22px] text-[11px] font-black uppercase tracking-[0.15em] transition-all relative z-10 ${activeTab === 'cart' ? 'text-[#E11145]' : 'text-gray-400 dark:text-gray-500'}`}
           >
             <ShoppingBasket size={22} fill={activeTab === 'cart' ? 'currentColor' : 'none'} />
             Giỏ hàng ({cart.items.length})
           </button>
           <button 
            onClick={() => setActiveTab('orders')}
            className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-[22px] text-[11px] font-black uppercase tracking-[0.15em] transition-all relative z-10 ${activeTab === 'orders' ? 'text-[#E11145]' : 'text-gray-400 dark:text-gray-500'}`}
           >
             <ClipboardList size={22} fill={activeTab === 'orders' ? 'currentColor' : 'none'} />
             Đơn hàng
           </button>
        </div>
      </div>

      <div className="flex-1 no-scrollbar overflow-y-auto">
        {activeTab === 'cart' ? (
          <div className="animate-fade-in px-6 py-8 space-y-12">
            {/* User Dashboard Summary - Compact & Clear */}
            <div className="bg-white dark:bg-gray-800 rounded-[44px] p-7 flex items-center gap-6 shadow-xl border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-pink-50 dark:bg-pink-900/10 rounded-full translate-x-10 -translate-y-10 group-hover:scale-125 transition-transform duration-1000" />
               <div className="w-18 h-18 bg-pink-50 dark:bg-pink-900/20 rounded-[30px] flex items-center justify-center text-4xl shadow-inner shrink-0 border border-pink-100/50">
                  {cart.items.length > 0 ? '🧺' : '🏪'}
               </div>
               <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2">
                    Chào <span className="text-[#E11145] font-black">{user.name.split(' ').pop()}</span>!
                  </p>
                  <p className="text-lg font-black text-gray-800 dark:text-white leading-tight tracking-tight">
                    {cart.items.length > 0 
                      ? `Giỏ đang có ${cart.items.length} deal!` 
                      : 'Hãy thêm deal vào giỏ nào!'}
                  </p>
               </div>
               <button 
                onClick={() => setActiveTab('cart')}
                className="bg-white dark:bg-gray-700 p-4 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-600 text-[#E11145] active:scale-90 transition-all z-10 hover:bg-pink-50"
               >
                 <ChevronRight size={22} strokeWidth={3} />
               </button>
            </div>

            {/* Main Content Area */}
            <div className="space-y-12">
               {/* Cart Component */}
               <Cart />

               {/* Shopping Recommendation Header */}
               <div className="flex justify-between items-center mb-6 px-1">
                 <div className="flex items-center gap-3">
                    <h2 className="text-xl font-black font-header text-gray-800 dark:text-white uppercase tracking-tighter">Deal đã lưu</h2>
                    <div className="w-2 h-2 bg-pink-500 rounded-full animate-ping" />
                 </div>
                 <button 
                   onClick={() => setCurrentPage('saved')}
                   className="text-[11px] text-[#E11145] font-black uppercase tracking-widest bg-pink-50 dark:bg-pink-900/20 px-4 py-2 rounded-full"
                 >
                   Xem tất cả
                 </button>
               </div>
               
               {savedProducts.length === 0 ? (
                 <div className="p-12 text-center bg-gray-50 dark:bg-gray-800/40 rounded-[44px] border-2 border-dashed border-gray-200 dark:border-gray-700">
                   <p className="text-xs text-gray-400 font-bold italic uppercase tracking-widest opacity-60">Chưa có deal nào được lưu.</p>
                   <button 
                     onClick={() => setCurrentPage('home')}
                     className="mt-6 bg-[#1A1A1A] text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl"
                   >
                     Khám phá deal ngay
                   </button>
                 </div>
               ) : (
                 <div className="grid grid-cols-2 gap-5">
                   {savedProducts.map(p => (
                     <ProductCard key={p.id} product={p} />
                   ))}
                 </div>
               )}
            </div>
          </div>
        ) : (
          <div className="flex-1 animate-fade-in no-scrollbar overflow-y-auto">
            <Orders />
          </div>
        )}
      </div>
    </div>
  );
};
