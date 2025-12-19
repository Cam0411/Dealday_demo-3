
import React from 'react';
import { Home, Search, ShoppingBasket, User, Bell, Heart, Users, LayoutGrid, MapPin, Mic, Camera, ChevronDown } from 'lucide-react';
import { useApp } from '../AppContext';

export const Header: React.FC = () => {
  const { currentPage, setCurrentPage, setSearchQuery, wishlist, user } = useApp();
  const isSearchPage = currentPage === 'search';
  
  return (
    <div className="bg-gradient-to-br from-[#8E2DE2] to-[#4A00E0] p-4 pt-10 pb-6 rounded-b-[40px] shadow-lg sticky top-0 z-50 border-b border-white/10 transition-colors">
      {/* Search Page Specialized Header Title */}
      {isSearchPage ? (
        <div className="flex justify-between items-center mb-6 px-1 animate-fade-in">
          <div>
            <h1 className="text-2xl font-black text-white font-header uppercase tracking-tighter leading-none">Khám phá Deal</h1>
            <p className="text-[9px] text-white/60 font-bold uppercase tracking-[0.2em] mt-1.5">Săn tìm sản phẩm FMCG hời nhất</p>
          </div>
          <button 
            onClick={() => setCurrentPage('products')}
            className="flex items-center gap-2.5 bg-white/15 backdrop-blur-xl px-5 py-2.5 rounded-[20px] border border-white/25 text-white active:scale-95 transition-all hover:bg-white/25 shadow-xl"
          >
            <LayoutGrid size={18} strokeWidth={2.5} />
            <span className="text-[10px] font-black uppercase tracking-widest">Kệ hàng</span>
          </button>
        </div>
      ) : (
        /* Default Top Location Bar */
        <div className="flex justify-between items-center mb-4 px-1">
          <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
             <MapPin size={12} className="text-white" />
             <span className="text-[10px] font-bold text-white truncate max-w-[120px]">{user.location.address}</span>
             <ChevronDown size={12} className="text-white/70" />
          </div>
          <div className="flex gap-2">
             <button className="relative p-2 bg-white/10 rounded-full text-white">
                <Bell size={18} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-purple-600"></span>
             </button>
          </div>
        </div>
      )}

      {/* Search Input Area */}
      <div className="flex items-center gap-2">
          {!isSearchPage && (
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setCurrentPage('home')}>
              <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-[#4A00E0] font-black text-xs shadow-lg">DD</div>
            </div>
          )}
          
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Granola giảm 30%..."
              className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-2xl py-3 pl-11 pr-16 outline-none text-sm shadow-inner border-2 border-transparent focus:border-pink-200 transition-all"
              onFocus={() => setCurrentPage('search')}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gray-300 border-l border-gray-100 pl-3">
               <Mic size={18} className="hover:text-[#E11145] transition-colors cursor-pointer" />
               <Camera size={18} className="hover:text-[#E11145] transition-colors cursor-pointer" />
            </div>
          </div>
      </div>
    </div>
  );
};

export const BottomNav: React.FC = () => {
  const { currentPage, setCurrentPage, cart } = useApp();
  
  const tabs = [
    { id: 'products', icon: LayoutGrid, label: 'Kệ hàng' },
    { id: 'community', icon: Users, label: 'Họp chợ' },
    { id: 'home', icon: Home, label: 'Trang chủ', special: true },
    { id: 'shopping', icon: ShoppingBasket, label: 'Đi chợ', badge: cart.items.length },
    { id: 'profile', icon: User, label: 'Tôi' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-700 flex justify-around items-end py-2 px-1 pb-6 z-50 shadow-[0_-4px_16px_rgba(0,0,0,0.05)]">
      {tabs.map(tab => (
        <button 
          key={tab.id}
          onClick={() => setCurrentPage(tab.id as any)}
          className={`flex flex-col items-center gap-1 transition-all flex-1 ${currentPage === tab.id ? 'text-[#E11145]' : 'text-gray-400 dark:text-gray-500'}`}
        >
          <div className={`relative p-2 rounded-2xl transition-all duration-300 ${
            tab.special 
              ? currentPage === tab.id 
                ? 'bg-gradient-to-br from-[#E11145] to-[#8A1F96] text-white -translate-y-2 shadow-lg shadow-pink-200 dark:shadow-none' 
                : 'bg-pink-50 dark:bg-pink-900/10 text-[#E11145] -translate-y-1'
              : currentPage === tab.id 
                ? 'bg-pink-50 dark:bg-pink-900/20 scale-110' 
                : 'hover:bg-gray-50 dark:hover:bg-gray-700/30'
          }`}>
            <tab.icon size={tab.special ? 24 : 22} fill={currentPage === tab.id && !tab.special ? 'currentColor' : 'none'} strokeWidth={2.5} />
            {tab.badge ? (
              <span className="absolute -top-1 -right-1 bg-[#E11145] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white dark:border-gray-800">
                {tab.badge}
              </span>
            ) : null}
          </div>
          <span className={`text-[9px] font-bold uppercase tracking-tight ${tab.special ? 'mt-0.5' : ''}`}>
            {tab.label}
          </span>
        </button>
      ))}
    </nav>
  );
};
