
import React, { useState } from 'react';
import { Package, Clock, CheckCircle2, QrCode, Phone, XCircle, Receipt } from 'lucide-react';
import { useApp } from '../AppContext';

export const Orders: React.FC = () => {
  const { orders, setCurrentPage, cancelOrder } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'processing' | 'completed'>('all');
  const [showCancelConfirm, setShowCancelConfirm] = useState<string | null>(null);

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  const filteredOrders = orders.filter(o => {
    if (activeTab === 'all') return true;
    if (activeTab === 'processing') return o.status === 'ordered' || o.status === 'preparing';
    if (activeTab === 'completed') return o.status === 'ready' || o.status === 'completed';
    return true;
  });

  const getStatusInfo = (status: string) => {
    switch(status) {
      case 'ordered': return { label: 'Đã đặt hàng', icon: <Package size={16} />, color: 'text-blue-500', bg: 'bg-blue-50' };
      case 'preparing': return { label: 'Đang chuẩn bị', icon: <Clock size={16} />, color: 'text-orange-500', bg: 'bg-orange-50' };
      case 'ready': return { label: 'Sẵn sàng lấy', icon: <CheckCircle2 size={16} />, color: 'text-green-500', bg: 'bg-green-50' };
      case 'cancelled': return { label: 'Đã hủy', icon: <XCircle size={16} />, color: 'text-red-500', bg: 'bg-red-50' };
      default: return { label: 'Hoàn thành', icon: <CheckCircle2 size={16} />, color: 'text-gray-400', bg: 'bg-gray-50' };
    }
  };

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 p-8 text-center">
        <div className="w-32 h-32 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center text-6xl mb-6">📦</div>
        <h2 className="text-xl font-header font-bold text-gray-800 dark:text-white mb-2">Chưa có đơn hàng nào</h2>
        <p className="text-gray-400 text-sm mb-8">Hãy săn những deal hời ngay để tích điểm thưởng và nâng hạng hội viên!</p>
        <button onClick={() => setCurrentPage('products')} className="bg-[#FF6B35] text-white px-8 py-3 rounded-2xl font-bold shadow-lg">Bắt đầu mua sắm</button>
      </div>
    );
  }

  return (
    <div className="pb-24 animate-fade-in">
      {/* Filter Tabs Sub-header */}
      <div className="p-4 pt-2">
        <div className="flex bg-gray-100 dark:bg-gray-700 p-1 rounded-xl mb-6">
           {(['all', 'processing', 'completed'] as const).map(tab => (
             <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-[10px] font-bold rounded-lg transition-all ${activeTab === tab ? 'bg-white dark:bg-gray-600 text-orange-500 shadow-sm' : 'text-gray-400'}`}
             >
               {tab === 'all' ? 'Tất cả' : tab === 'processing' ? 'Đang xử lý' : 'Đã giao'}
             </button>
           ))}
        </div>

        <div className="space-y-4">
          {filteredOrders.map(order => {
            const status = getStatusInfo(order.status);
            return (
              <div key={order.id} className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="p-4">
                  <div className="flex justify-between items-start mb-3">
                     <div>
                       <span className="text-[10px] font-bold text-gray-400 uppercase">Mã đơn: #{order.id}</span>
                       <h3 className="text-sm font-bold text-gray-800 dark:text-white line-clamp-1">{order.items[0].product.store.name}</h3>
                     </div>
                     <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${status.bg} ${status.color} text-[10px] font-bold`}>
                        {status.icon}
                        {status.label}
                     </div>
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                     <div className="flex -space-x-3">
                        {order.items.slice(0, 3).map(it => (
                          <div key={it.product.id} className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center text-xl shadow-sm">
                            {it.product.image}
                          </div>
                        ))}
                     </div>
                     <div className="text-[10px] text-gray-400 font-medium">
                        {order.items.length} SP • {formatPrice(order.totalAmount)}
                     </div>
                  </div>

                  <div className="flex gap-2">
                     {order.status !== 'cancelled' && (
                       <button className="flex-1 bg-orange-50 dark:bg-orange-900/20 text-[#FF6B35] py-2.5 rounded-xl text-[10px] font-bold flex items-center justify-center gap-2">
                          <QrCode size={14} /> Mã QR
                       </button>
                     )}
                     <button className="flex-1 bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-white py-2.5 rounded-xl text-[10px] font-bold flex items-center justify-center gap-2">
                        <Receipt size={14} /> Chi tiết
                     </button>
                     {order.status === 'ordered' && (
                       <button 
                        onClick={() => setShowCancelConfirm(order.id)}
                        className="p-2.5 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-xl"
                       >
                         <XCircle size={18} />
                       </button>
                     )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showCancelConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end">
           <div className="bg-white dark:bg-gray-800 w-full rounded-t-[32px] p-6 animate-slide-up">
              <div className="w-12 h-1 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-6"></div>
              <h2 className="text-xl font-header font-bold text-gray-800 dark:text-white mb-2">Hủy đơn hàng này?</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Bạn chắc chắn muốn hủy đơn #{showCancelConfirm}? Điểm thưởng dự kiến sẽ bị thu hồi.</p>
              
              <div className="space-y-3">
                 <button 
                  onClick={() => { cancelOrder(showCancelConfirm); setShowCancelConfirm(null); }}
                  className="w-full bg-red-500 text-white py-4 rounded-2xl font-bold shadow-lg"
                 >
                   Xác nhận hủy đơn
                 </button>
                 <button 
                  onClick={() => setShowCancelConfirm(null)}
                  className="w-full bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white py-4 rounded-2xl font-bold"
                 >
                   Quay lại
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
