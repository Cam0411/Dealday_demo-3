
import React, { useState } from 'react';
import { ChevronLeft, X, ChevronRight, Check } from 'lucide-react';
import { useApp } from '../AppContext';

export const CheckoutTime: React.FC = () => {
  const { setCurrentPage, checkoutData, placeOrder } = useApp();
  const [selectedDay, setSelectedDay] = useState(30);
  const [selectedTime, setSelectedTime] = useState({ h: 12, m: 25, s: 4 });

  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  const handlePlaceOrder = () => {
    if (!checkoutData) {
      alert("Thiếu thông tin thanh toán!");
      setCurrentPage('shopping');
      return;
    }
    const dateStr = `${selectedDay}/10/2025`;
    const timeStr = `${selectedTime.h}:${selectedTime.m}:${selectedTime.s}`;
    placeOrder(checkoutData.phone, checkoutData.email, { date: dateStr, slot: timeStr });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#D8E4FF] to-[#EBD8FF] dark:from-gray-900 dark:to-gray-800 flex flex-col p-4 pt-12 animate-fade-in">
      {/* Top Controls */}
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={() => setCurrentPage('shopping')}
          className="p-3 bg-white/50 dark:bg-gray-700/50 backdrop-blur rounded-2xl shadow-sm text-gray-800 dark:text-white"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => setCurrentPage('shopping')}
          className="p-3 bg-white/50 dark:bg-gray-700/50 backdrop-blur rounded-2xl shadow-sm text-gray-800 dark:text-white"
        >
          <X size={20} />
        </button>
      </div>

      {/* Hero Banner */}
      <div className="bg-yellow-200 dark:bg-yellow-900/40 rounded-[40px] p-8 mb-8 relative overflow-hidden flex flex-col items-center text-center">
         <h2 className="text-xl font-black font-header text-gray-800 dark:text-white leading-tight z-10">
           Hãy cho tôi biết thời gian dự kiến bạn sẽ đến lấy đơn
         </h2>
         <div className="mt-4 flex gap-2 z-10">
            <div className="w-16 h-16 bg-white/30 rounded-2xl backdrop-blur flex items-center justify-center text-3xl">🥤</div>
            <div className="w-16 h-16 bg-white/30 rounded-2xl backdrop-blur flex items-center justify-center text-3xl">🥨</div>
            <div className="w-16 h-16 bg-white/30 rounded-2xl backdrop-blur flex items-center justify-center text-3xl">🧴</div>
         </div>
         <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
      </div>

      {/* Calendar Section */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-[40px] p-6 mb-6 shadow-xl border border-white/50 dark:border-gray-700">
         <div className="flex justify-between items-center mb-6 px-2">
            <h3 className="font-black text-gray-800 dark:text-white">Chọn ngày</h3>
            <div className="flex items-center gap-2 text-gray-400 font-bold text-xs uppercase">
               <ChevronLeft size={16} /> Thg10 2025 <ChevronRight size={16} />
            </div>
         </div>

         <div className="grid grid-cols-7 gap-y-3 gap-x-1 text-center">
            {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(d => (
              <span key={d} className="text-[9px] font-black text-gray-300 uppercase">{d}</span>
            ))}
            {/* Blank spaces for calendar start */}
            <span className="p-2"></span>
            <span className="p-2"></span>
            {days.map(d => (
              <button 
                key={d}
                onClick={() => setSelectedDay(d)}
                className={`w-9 h-9 flex items-center justify-center text-[13px] font-bold rounded-full transition-all ${selectedDay === d ? 'bg-[#E11145] text-white shadow-lg scale-110' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
              >
                {d}
              </button>
            ))}
         </div>
      </div>

      {/* Time Picker Section */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-[40px] p-6 mb-8 shadow-xl border border-white/50 dark:border-gray-700 flex justify-between items-center">
         <h3 className="font-black text-gray-800 dark:text-white">Chọn giờ</h3>
         <div className="flex items-center gap-3 text-2xl font-price font-black text-gray-800 dark:text-white tracking-tighter">
            <div className="flex flex-col items-center">
               <span>{selectedTime.h}</span>
            </div>
            <span>:</span>
            <div className="flex flex-col items-center">
               <span>{selectedTime.m}</span>
            </div>
            <span>:</span>
            <div className="flex flex-col items-center relative">
               <span>{selectedTime.s}</span>
               <div className="absolute -top-3 text-[10px] opacity-20">4</div>
               <div className="absolute -bottom-3 text-[10px] opacity-20">5</div>
            </div>
         </div>
      </div>

      {/* Info Label */}
      <p className="px-8 text-center text-xs text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
        Đừng lo, chúng tôi sẽ gửi lời nhắc đến bạn <span className="text-[#E11145] font-black">trước giờ hẹn 30 phút</span>, và bạn có thể thay đổi thời gian nếu không thể đến theo lịch.
      </p>

      {/* Submit Button */}
      <div className="px-4">
         <button 
          onClick={handlePlaceOrder}
          className="w-full bg-white dark:bg-gray-800 p-2 rounded-full shadow-2xl flex items-center justify-between group active:scale-[0.98] transition-all"
         >
            <div className="w-16 h-16 bg-yellow-200 dark:bg-yellow-600 rounded-full flex items-center justify-center text-gray-800 dark:text-white group-active:translate-x-full transition-transform duration-500">
               <ChevronRight size={32} strokeWidth={3} className="animate-pulse" />
               <ChevronRight size={32} strokeWidth={3} className="absolute opacity-30 translate-x-2" />
            </div>
            <span className="flex-1 text-center font-black font-header text-gray-800 dark:text-white uppercase tracking-widest text-sm">Đặt Đơn Ngay</span>
            <div className="w-16" /> {/* Spacer */}
         </button>
      </div>
    </div>
  );
};
