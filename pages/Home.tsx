
import React, { useState, useEffect } from 'react';
import { ChevronRight, Clock, Zap, TrendingUp, ShoppingBag, MapPin, Sparkles, Map, Gift, Ticket, User } from 'lucide-react';
import { useApp } from '../AppContext';
import { categories, stores } from '../mockData';
import { ProductCard } from '../components/ProductCard';
import { SkeletonProductCard } from '../components/SkeletonCard';

export const Home: React.FC = () => {
  const { products, setCurrentPage, setSelectedCategory, setSelectedStore } = useApp();
  const [activeBanner, setActiveBanner] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ h: 3, m: 32, s: 59 });

  const banners = [
    { title: "ĐUA ĐƠN BLACK FRIDAY", desc: "Ưu đãi FMCG cực sốc lên tới 70%", bg: "bg-[#1A1A1A]", img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1000" },
    { title: "GẠO NGON GIÁ HỜI", desc: "ST25 giảm 30%", bg: "bg-[#4A00E0]", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=1000" },
  ];

  const quickMenu = [
    { label: "Deal hot gần bạn", icon: <Map size={20} className="text-red-500" />, bg: "bg-red-50" },
    { label: "11.11 sale", icon: "🔥", bg: "bg-orange-50" },
    { label: "Mã giảm giá", icon: <Ticket size={20} className="text-yellow-600" />, bg: "bg-yellow-50" },
    { label: "Voucher thành viên", icon: <Gift size={20} className="text-pink-500" />, bg: "bg-pink-50" },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const bannerTimer = setInterval(() => setActiveBanner(prev => (prev + 1) % banners.length), 5000);
    return () => clearInterval(bannerTimer);
  }, [banners.length]);

  useEffect(() => {
    const countdownTimer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { h: prev.h, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(countdownTimer);
  }, []);

  return (
    <div className="pb-24 dark:bg-gray-900 transition-colors animate-fade-in overflow-x-hidden">
      {/* Welcome Section */}
      <div className="px-6 pt-6 mb-6 flex items-center justify-between">
         <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full border-2 border-purple-100 overflow-hidden shadow-lg p-0.5 bg-white">
               <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" alt="Avatar" className="w-full h-full object-cover rounded-full" />
            </div>
            <div>
               <h2 className="text-xl font-black text-gray-900 dark:text-white leading-tight tracking-tight">Xin chào Ánh!</h2>
               <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest opacity-80">Săn deal gì cho người đẹp?</p>
            </div>
         </div>
      </div>

      {/* Quick Menu Circles */}
      <div className="px-6 mb-8">
         <div className="grid grid-cols-4 gap-4">
            {quickMenu.map((item, idx) => (
               <div key={idx} className="flex flex-col items-center gap-2 group cursor-pointer active:scale-95 transition-all">
                  <div className={`w-14 h-14 ${item.bg} dark:bg-gray-800 rounded-2xl flex items-center justify-center text-xl shadow-sm group-hover:shadow-md border border-white dark:border-gray-700 transition-all`}>
                     {item.icon}
                  </div>
                  <span className="text-[10px] font-black text-gray-600 dark:text-gray-400 text-center leading-tight uppercase tracking-tighter">
                    {item.label}
                  </span>
               </div>
            ))}
         </div>
      </div>

      {/* Brand Logos Circles */}
      <div className="px-6 mb-8 overflow-x-auto no-scrollbar flex gap-6 pb-2">
         {stores.map(store => (
            <div 
              key={store.id} 
              onClick={() => { setSelectedStore(store); setCurrentPage('store-detail'); }}
              className="flex flex-col items-center gap-2 min-w-[60px] cursor-pointer group active:scale-95 transition-all"
            >
               <div className="w-16 h-16 rounded-full border-2 border-blue-50 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden p-2 shadow-sm group-hover:border-blue-400 transition-colors">
                  <img src={store.logo} className="w-full h-full object-contain" alt={store.name} />
               </div>
               <span className="text-[10px] font-black text-gray-500 dark:text-gray-400 text-center truncate w-full uppercase tracking-tighter">
                  {store.name.split(' ')[0]} Mall
               </span>
            </div>
         ))}
      </div>

      {/* Main Banner */}
      <div className="px-6 mb-10">
         <div className={`relative h-56 rounded-[44px] ${banners[activeBanner].bg} overflow-hidden shadow-2xl group`}>
            <img src={banners[activeBanner].img} className="w-full h-full object-cover opacity-70 transition-transform duration-[10s] ease-linear transform scale-100 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
               <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] w-max mb-3 border border-white/10">SỰ KIỆN HOT</div>
               <h3 className="text-2xl font-header font-black leading-tight mb-2 tracking-tighter uppercase">{banners[activeBanner].title}</h3>
               <p className="text-[11px] opacity-80 mb-4 font-bold uppercase tracking-widest">{banners[activeBanner].desc}</p>
               <div className="flex gap-1.5">
                  {banners.map((_, idx) => (
                    <div key={idx} className={`h-1.5 rounded-full transition-all duration-500 ${idx === activeBanner ? 'w-10 bg-white' : 'w-1.5 bg-white/40'}`} />
                  ))}
               </div>
            </div>
         </div>
      </div>

      {/* Section: Top Deal hạng A */}
      <div className="px-6 mb-10">
         <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
               <h2 className="text-xl font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter">Top deal hạng A</h2>
               <div className="w-5 h-5 bg-purple-600 rounded-full text-white flex items-center justify-center text-[10px] shadow-lg animate-pulse">⭐</div>
            </div>
            <button className="text-[11px] font-black text-purple-600 uppercase tracking-tighter flex items-center gap-1">Xem tất cả <ChevronRight size={14} /></button>
         </div>
         
         <div className="grid grid-cols-2 gap-4">
            {/* Cột 1: Deal lớn */}
            <div className="bg-pink-50 dark:bg-pink-900/10 rounded-[40px] p-6 flex flex-col justify-between border border-pink-100 dark:border-pink-900/20 shadow-sm relative overflow-hidden group active:scale-95 transition-all">
               <div className="absolute -right-4 -top-4 w-24 h-24 bg-pink-100/50 dark:bg-pink-800/20 rounded-full blur-2xl" />
               <div className="relative h-40 mb-4 flex items-center justify-center">
                  <img src="https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-contain drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-0 left-0 bg-[#E11145] text-white text-[11px] font-black px-3 py-1.5 rounded-2xl shadow-lg">-25%</div>
               </div>
               <div className="relative z-10">
                  <p className="text-[10px] font-black text-[#E11145] uppercase tracking-widest mb-1">MUA 2 TẶNG 1</p>
                  <h4 className="text-lg font-black text-gray-900 dark:text-white leading-tight">Doughnut Box</h4>
                  <div className="flex items-center gap-1 mt-2 text-[#E11145] font-black text-[11px] uppercase">Xem Menu <ChevronRight size={14} /></div>
               </div>
            </div>

            {/* Cột 2: Grid các deal nhỏ */}
            <div className="grid grid-rows-2 gap-4">
               <div className="bg-yellow-50 dark:bg-yellow-900/10 rounded-[32px] p-5 flex items-center justify-between border border-yellow-100 dark:border-yellow-900/20 shadow-sm active:scale-95 transition-all group">
                  <div className="flex-1">
                     <p className="text-[9px] font-bold text-yellow-600 uppercase tracking-widest">Flash sale</p>
                     <h5 className="text-sm font-black text-gray-900 dark:text-white">Choco Cookies</h5>
                     <p className="text-[10px] text-yellow-700 font-bold mt-1">GIẢM 50%</p>
                  </div>
                  <img src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=200" className="w-16 h-16 object-cover rounded-[20px] shadow-md transform group-hover:rotate-12 transition-transform" />
               </div>
               <div className="bg-blue-50 dark:bg-blue-900/10 rounded-[32px] p-5 flex items-center justify-between border border-blue-100 dark:border-blue-900/20 shadow-sm active:scale-95 transition-all group">
                  <div className="flex-1">
                     <p className="text-[9px] font-bold text-blue-600 uppercase tracking-widest">Bestseller</p>
                     <h5 className="text-sm font-black text-gray-900 dark:text-white">Berry Smoothie</h5>
                     <p className="text-[10px] text-blue-700 font-bold mt-1">HOT DEAL</p>
                  </div>
                  <img src="https://images.unsplash.com/photo-1553531384-cc64ac80f931?auto=format&fit=crop&q=80&w=200" className="w-16 h-16 object-cover rounded-[20px] shadow-md transform group-hover:rotate-12 transition-transform" />
               </div>
            </div>
         </div>
      </div>

      {/* Section: Chào tuần mới giảm 50% */}
      <div className="px-6 mb-10">
         <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
               <h2 className="text-xl font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter">Chào tuần mới giảm 50%</h2>
               <div className="w-5 h-5 bg-blue-600 rounded-full text-white flex items-center justify-center text-[10px] shadow-lg animate-bounce">⚡</div>
            </div>
         </div>

         <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-[40px] overflow-hidden border border-gray-100 dark:border-gray-700 group cursor-pointer shadow-md active:scale-95 transition-all">
               <div className="h-44 relative">
                  <img src="https://images.unsplash.com/photo-1544787210-221043329007?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute top-4 left-4 bg-green-500 text-white text-[9px] font-black px-2.5 py-1.5 rounded-xl shadow-lg uppercase tracking-wider">SALE NGÀY ĐÔI</div>
               </div>
               <div className="p-5">
                  <h4 className="text-sm font-black text-gray-900 dark:text-white line-clamp-2 mb-1 leading-snug">Mua 2 Tặng 1 Matcha Latte Thượng Hạng</h4>
                  <div className="flex items-center gap-1.5 mt-2">
                     <div className="w-4 h-4 bg-green-600 rounded-full flex items-center justify-center text-[8px] text-white font-bold">7</div>
                     <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">7-Eleven Mall</p>
                  </div>
               </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-[40px] overflow-hidden border border-gray-100 dark:border-gray-700 group cursor-pointer shadow-md active:scale-95 transition-all">
               <div className="h-44 relative">
                  <img src="https://images.unsplash.com/photo-1550583724-1255d1426639?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute top-4 left-4 bg-blue-600 text-white text-[9px] font-black px-2.5 py-1.5 rounded-xl shadow-lg uppercase tracking-wider">SĂN DEAL FMCG</div>
               </div>
               <div className="p-5">
                  <h4 className="text-sm font-black text-gray-900 dark:text-white line-clamp-2 mb-1 leading-snug">Mua 4 Tặng 2 Sữa Vinamilk Ít Đường 180ml</h4>
                  <div className="flex items-center gap-1.5 mt-2">
                     <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-[6px] text-white font-bold">BHX</div>
                     <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Bách Hóa Xanh Mall</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Section: Deal mới lên sàn with Countdown */}
      <div className="px-6 mb-10">
         <div className="flex flex-col items-center mb-8">
            <h2 className="text-2xl font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter mb-4">Deal mới lên sàn</h2>
            <div className="flex gap-3 text-4xl font-price font-black">
               <div className="bg-pink-50 dark:bg-pink-900/30 text-[#E11145] w-16 h-20 rounded-[24px] flex flex-col items-center justify-center shadow-inner border-2 border-pink-100 dark:border-pink-900/50 relative animate-timer-glow">
                  <span className="animate-soft-pulse">{timeLeft.h}</span>
                  <span className="text-[8px] uppercase tracking-widest absolute bottom-2 opacity-50">giờ</span>
               </div>
               <span className="self-center text-[#E11145] font-price animate-pulse">:</span>
               <div className="bg-pink-50 dark:bg-pink-900/30 text-[#E11145] w-16 h-20 rounded-[24px] flex flex-col items-center justify-center shadow-inner border-2 border-pink-100 dark:border-pink-900/50 relative animate-timer-glow">
                  <span className="animate-soft-pulse">{timeLeft.m.toString().padStart(2, '0')}</span>
                  <span className="text-[8px] uppercase tracking-widest absolute bottom-2 opacity-50">phút</span>
               </div>
               <span className="self-center text-[#E11145] font-price animate-pulse">:</span>
               <div className="bg-pink-50 dark:bg-pink-900/30 text-[#E11145] w-16 h-20 rounded-[24px] flex flex-col items-center justify-center shadow-inner border-2 border-pink-100 dark:border-pink-900/50 relative animate-timer-glow">
                  <span className="animate-soft-pulse" key={timeLeft.s}>{timeLeft.s.toString().padStart(2, '0')}</span>
                  <span className="text-[8px] uppercase tracking-widest absolute bottom-2 opacity-50">giây</span>
               </div>
            </div>
         </div>

         {/* Grid Layout for Featured Products */}
         <div className="grid grid-cols-2 gap-5">
            {products.slice(0, 4).map((p, idx) => (
              <div key={p.id} 
                className={`rounded-[44px] p-6 relative overflow-hidden group shadow-xl transition-all active:scale-95 border border-white/20 ${
                  idx === 0 ? 'bg-[#E2FF4F]' : 
                  idx === 1 ? 'bg-[#FFE4E4]' : 
                  idx === 2 ? 'bg-[#5B5BFF] text-white shadow-blue-200 dark:shadow-none' : 
                  'bg-[#C2F4FF]'
                }`}
              >
                 <div className="relative z-10 h-full flex flex-col">
                    <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${idx === 2 ? 'text-white/70' : 'text-gray-500/70'}`}>
                      {p.brand}
                    </p>
                    <h4 className={`text-xs font-black mb-3 line-clamp-1 ${idx === 2 ? 'text-white' : 'text-gray-900'}`}>{p.name}</h4>
                    <div className="h-32 mb-4 flex items-center justify-center relative">
                       <img src={p.image} className="w-full h-full object-contain transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 drop-shadow-lg" />
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                       <span className={`text-base font-black font-price ${idx === 2 ? 'text-white' : 'text-gray-900'}`}>{p.salePrice.toLocaleString()}đ</span>
                       <div 
                         onClick={(e) => { e.stopPropagation(); setSelectedStore(p.store); setCurrentPage('store-detail'); }}
                         className={`p-2.5 rounded-full shadow-lg ${idx === 2 ? 'bg-white text-blue-600' : 'bg-black text-white hover:scale-110 transition-transform'}`}
                        >
                          <ChevronRight size={16} strokeWidth={3} />
                       </div>
                    </div>
                 </div>
                 {/* Decorative Circle BG */}
                 <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                 <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-black/5 rounded-full blur-xl" />
              </div>
            ))}
         </div>
      </div>

      {/* Recommended Section */}
      <div className="px-6 mb-10">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
             <h2 className="text-xl font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter">Đề xuất cho bạn</h2>
             <div className="w-5 h-5 bg-pink-500 rounded-full text-white flex items-center justify-center text-[10px] shadow-lg animate-pulse">✨</div>
          </div>
          <button onClick={() => setCurrentPage('products')} className="text-[11px] font-black text-pink-600 uppercase tracking-tighter">Xem thêm</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, idx) => (
              <SkeletonProductCard key={idx} />
            ))
          ) : (
            products.map(p => (
              <ProductCard key={p.id} product={p} />
            ))
          )}
        </div>
      </div>

      <div className="px-6 pb-6">
        <button 
          onClick={() => setCurrentPage('products')}
          className="w-full py-6 bg-white dark:bg-gray-800 border-2 border-dashed border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 rounded-[32px] font-black text-sm uppercase tracking-[0.2em] hover:border-[#E11145] dark:hover:border-pink-800 hover:text-[#E11145] transition-all flex items-center justify-center gap-3 active:scale-[0.98] shadow-sm"
        >
           <ShoppingBag size={20} />
           Khám phá kệ hàng FMCG
        </button>
      </div>
    </div>
  );
};
