
import React, { useMemo, useState } from 'react';
import { Trash2, MapPin, Plus, Minus, CreditCard, Gift, TrendingUp, Star, Save, Zap, CheckCircle2, ListChecks, Sparkles, ArrowRight, Info } from 'lucide-react';
import { useApp } from '../AppContext';
import { CartItem } from '../types';

export const Cart: React.FC = () => {
  const { cart, setCurrentPage, updateCartQuantity, removeFromCart, saveCartToHistory, user, setCheckoutData, addShoppingPlan } = useApp();
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);

  const groupedByStore = useMemo(() => {
    const groups: { [key: string]: CartItem[] } = {};
    cart.items.forEach(item => {
      const storeName = item.product.store.name;
      if (!groups[storeName]) groups[storeName] = [];
      groups[storeName].push(item);
    });
    return groups;
  }, [cart.items]);

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  const freeShipThreshold = 200000;
  const progress = Math.min((cart.subtotal / freeShipThreshold) * 100, 100);
  const isFreeShip = cart.subtotal >= freeShipThreshold;
  const totalSavings = cart.discount + cart.pointsDiscount;

  if (cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center py-24 animate-fade-in">
        <div className="w-44 h-44 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center text-8xl mb-10 shadow-inner border-8 border-white dark:border-gray-800">🧺</div>
        <h2 className="text-2xl font-header font-black text-gray-800 dark:text-gray-100 mb-4 uppercase tracking-tighter">Giỏ hàng trống!</h2>
        <p className="text-gray-400 dark:text-gray-500 text-sm mb-12 px-8 font-medium leading-relaxed">Hãy quay lại kệ hàng để tìm những deal FMCG hời nhất dành riêng cho bạn.</p>
        <button 
          onClick={() => setCurrentPage('home')}
          className="w-full max-w-xs bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white py-5 rounded-[28px] font-black uppercase tracking-widest shadow-xl shadow-pink-200 dark:shadow-none flex items-center justify-center gap-3 active:scale-95 transition-all"
        >
          ĐI SĂN DEAL NGAY <ArrowRight size={20} />
        </button>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!email || !email.includes('@')) {
       alert("Vui lòng nhập email hợp lệ để nhận xác nhận đơn hàng.");
       return;
    }
    setCheckoutData({ phone, email });
    setCurrentPage('checkout-time');
  };

  const handleSaveAsPlan = () => {
    const title = prompt("Nhập tên kế hoạch mua sắm (ví dụ: Đi chợ Tết, Sinh nhật...):");
    if (title) {
      addShoppingPlan(title, cart.items);
      saveCartToHistory('saved');
      alert(`Đã lưu giỏ hàng vào kế hoạch: ${title}`);
      setCurrentPage('shopping-plans');
    }
  };

  return (
    <div className="animate-fade-in pb-32">
      <div className="space-y-6">
        {/* Dynamic Savings Header - Optimized for visibility */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#434343] rounded-[44px] p-8 text-white shadow-2xl relative overflow-hidden border border-white/10">
          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex justify-between items-start">
               <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="bg-yellow-400 p-1 rounded-lg">
                      <Zap size={14} fill="currentColor" className="text-black" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-yellow-400">Siêu tiết kiệm</span>
                  </div>
                  <p className="text-xs opacity-60 font-bold uppercase tracking-widest">Tổng tiền tiết kiệm</p>
                  <div className="text-5xl font-price font-black tracking-tighter mt-1 drop-shadow-lg">{formatPrice(totalSavings)}</div>
               </div>
               <div className="bg-white/10 backdrop-blur-xl px-5 py-4 rounded-[28px] border border-white/20 flex flex-col items-center shadow-2xl">
                  <Sparkles size={24} className="text-yellow-400 mb-1 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-tighter text-white/90">Hạng {user.membershipTier}</span>
               </div>
            </div>
            
            {/* Savings Tip */}
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
               <Info size={16} className="text-blue-400 shrink-0" />
               <p className="text-[11px] font-bold text-gray-300 leading-tight">
                 Bạn đã tích lũy được thêm <span className="text-white">+{Math.floor(cart.total/10000)} điểm thưởng</span> từ giỏ hàng này!
               </p>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-pink-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        </div>

        {/* Freeship Progress - Enhanced */}
        <div className="bg-white dark:bg-gray-800 rounded-[40px] p-7 shadow-sm border border-gray-100 dark:border-gray-700">
           <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-4">
                 <div className={`p-4 rounded-2xl transition-colors duration-500 ${isFreeShip ? 'bg-green-50 text-green-600' : 'bg-pink-50 text-[#E11145]'}`}>
                   {isFreeShip ? <CheckCircle2 size={26} strokeWidth={2.5} /> : <Gift size={26} strokeWidth={2.5} />}
                 </div>
                 <div>
                    <h4 className="text-sm font-black text-gray-800 dark:text-gray-100 uppercase tracking-tight">Miễn phí vận chuyển</h4>
                    <p className={`text-[11px] font-bold mt-1 ${isFreeShip ? 'text-green-600' : 'text-gray-400'}`}>
                      {isFreeShip ? 'Chúc mừng! Đơn hàng của bạn đã được FREESHIP' : `Mua thêm ${formatPrice(freeShipThreshold - cart.subtotal)} để được Freeship`}
                    </p>
                 </div>
              </div>
              {isFreeShip && (
                <div className="bg-green-100 dark:bg-green-900/30 text-green-600 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-green-200">
                  Đã đạt
                </div>
              )}
           </div>
           <div className="relative h-6 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden p-1 shadow-inner">
              <div 
                className={`h-full transition-all duration-1000 rounded-full ${isFreeShip ? 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]' : 'bg-gradient-to-r from-[#E11145] to-[#FF6B35]'}`} 
                style={{ width: `${progress}%` }} 
              />
           </div>
        </div>

        {/* Store Groups */}
        {(Object.entries(groupedByStore) as [string, CartItem[]][]).map(([storeName, items]) => (
          <div key={storeName} className="bg-white dark:bg-gray-800 rounded-[40px] p-7 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6 pb-5 border-b border-gray-50 dark:border-gray-700">
               <div className="flex items-center gap-3">
                 <div className="w-11 h-11 bg-pink-50 dark:bg-pink-900/20 rounded-2xl flex items-center justify-center text-[#E11145] shadow-sm">
                    <MapPin size={22} />
                 </div>
                 <div>
                    <span className="font-black text-gray-800 dark:text-gray-100 text-sm block leading-none">{storeName}</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase mt-1 block tracking-tighter">Deal tại cửa hàng gần bạn</span>
                 </div>
               </div>
               <span className="bg-gray-50 dark:bg-gray-700 px-4 py-1.5 rounded-full text-[10px] text-gray-400 font-black uppercase tracking-widest">{items.length} SP</span>
            </div>
            <div className="space-y-8">
              {items.map(item => (
                <div key={item.id} className="flex gap-5 group">
                  <div className="w-22 h-22 bg-gray-50 dark:bg-gray-700 rounded-[30px] flex items-center justify-center text-4xl overflow-hidden border border-gray-50 dark:border-gray-600 shadow-inner group-hover:scale-105 transition-transform duration-500">
                    {item.product.image.startsWith('http') ? (
                      <img src={item.product.image} className="w-full h-full object-contain p-3" />
                    ) : (
                      <span className="p-2">{item.product.image}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="text-sm font-black text-gray-800 dark:text-white truncate pr-4 leading-tight">{item.product.name}</h3>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-300 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                       <div className="flex items-center bg-gray-50 dark:bg-gray-700 p-1.5 rounded-[22px] border border-gray-100 dark:border-gray-600 shadow-sm">
                          <button 
                            onClick={() => updateCartQuantity(item.id, -1)} 
                            className="w-8 h-8 bg-white dark:bg-gray-600 rounded-full flex items-center justify-center shadow-sm text-gray-800 dark:text-white active:scale-90 transition-all"
                          >
                            <Minus size={14} strokeWidth={3} />
                          </button>
                          <span className="w-10 text-center text-sm font-black dark:text-white font-price">{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQuantity(item.id, 1)} 
                            className="w-8 h-8 bg-white dark:bg-gray-600 rounded-full flex items-center justify-center shadow-sm text-gray-800 dark:text-white active:scale-90 transition-all"
                          >
                            <Plus size={14} strokeWidth={3} />
                          </button>
                       </div>
                       <div className="text-right">
                          <span className="text-[10px] text-gray-300 dark:text-gray-600 font-bold block line-through mb-[-2px]">{formatPrice(item.product.originalPrice * item.quantity)}</span>
                          <span className="text-lg font-black text-[#E11145] font-price tracking-tighter leading-none">{formatPrice(item.product.salePrice * item.quantity)}</span>
                       </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Payment Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-[44px] p-8 shadow-xl border border-gray-100 dark:border-gray-700 space-y-5 mb-32">
           <div className="space-y-4 pb-5 border-b border-dashed border-gray-100 dark:border-gray-700">
              <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                 <span>Tạm tính</span>
                 <span className="text-gray-800 dark:text-white">{formatPrice(cart.subtotal)}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold text-[#E11145] uppercase tracking-widest">
                 <span>Giảm giá từ deal</span>
                 <span className="bg-pink-50 dark:bg-pink-900/20 px-2 py-0.5 rounded-lg">-{formatPrice(cart.discount)}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold text-blue-500 uppercase tracking-widest">
                 <span>Phí giao hàng</span>
                 <span>{isFreeShip ? 'MIỄN PHÍ' : formatPrice(25000)}</span>
              </div>
           </div>
           <div className="flex justify-between items-center pt-2">
              <span className="font-header font-black text-gray-800 dark:text-white text-lg uppercase tracking-tighter">Tổng cộng</span>
              <div className="text-right">
                <span className="text-4xl font-price font-black text-[#E11145] tracking-tighter">
                  {formatPrice(cart.total + (isFreeShip ? 0 : 25000))}
                </span>
              </div>
           </div>
        </div>
      </div>

      {/* Optimized Floating Action Bar with Planning Functionality */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-2xl border-t border-gray-100 dark:border-gray-700 flex gap-4 z-50 shadow-[0_-15px_50px_rgba(0,0,0,0.15)]">
        <div className="flex flex-col gap-1 items-center">
          <button 
            onClick={handleSaveAsPlan}
            className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-[26px] flex items-center justify-center active:scale-90 transition-all shadow-inner border border-blue-100 dark:border-blue-900/30 group"
          >
            <ListChecks size={28} className="group-hover:scale-110 transition-transform" />
          </button>
          <span className="text-[8px] font-black uppercase text-blue-500 tracking-tighter">Kế hoạch</span>
        </div>
        
        <button 
          onClick={handleCheckout}
          className="flex-1 bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white h-16 rounded-[28px] font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-2xl shadow-pink-200 dark:shadow-none active:scale-[0.98] transition-all hover:brightness-110"
        >
          <CreditCard size={24} strokeWidth={2.5} />
          XÁC NHẬN ĐẶT HÀNG
        </button>
      </div>
    </div>
  );
};
