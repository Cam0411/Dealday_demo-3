
import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './AppContext';
import { Header, BottomNav } from './components/Navigation';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { Shopping } from './pages/Shopping';
import { Products } from './pages/Products';
import { CartHistory } from './pages/CartHistory';
import { SearchPage } from './pages/Search';
import { Profile } from './pages/Profile';
import { Community } from './pages/Community';
import { Saved } from './pages/Saved';
import { PointsHistory } from './pages/PointsHistory';
import { ExploreMap } from './pages/ExploreMap';
import { PostDetail } from './pages/PostDetail';
import { FavoriteStores } from './pages/FavoriteStores';
import { ShoppingPlans } from './pages/ShoppingPlans';
import { StoreDetail } from './pages/StoreDetail';
import { CheckoutTime } from './pages/CheckoutTime';
import { SplashScreen } from './components/SplashScreen';
import { Mail, Check, X, Send, Loader2 } from 'lucide-react';

const EmailConfirmationModal: React.FC = () => {
  const { lastSentEmail, lastRecipientEmail, setLastSentEmail } = useApp();
  if (!lastSentEmail) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md animate-fade-in">
       <div className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-[40px] shadow-2xl border border-white/20 relative overflow-hidden flex flex-col max-h-[80vh]">
          {/* Email Send Animation Header */}
          <div className="bg-gradient-to-br from-[#E11145] to-[#8A1F96] p-8 text-white flex flex-col items-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
             <div className="relative w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-[#E11145] shadow-xl animate-bounce mb-4">
                <Mail size={40} />
             </div>
             <h2 className="text-xl font-header font-bold text-center">Đã gửi email!</h2>
             <p className="text-[10px] opacity-90 mt-1 uppercase tracking-widest font-bold text-center">
                Đã gửi đến: {lastRecipientEmail}
             </p>
          </div>

          <div className="p-6 flex-1 overflow-y-auto no-scrollbar">
             <div className="bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-4 border border-gray-100 dark:border-gray-700 italic text-sm text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
                {lastSentEmail}
             </div>
          </div>

          <div className="p-6 pt-0">
             <button 
               onClick={() => setLastSentEmail(null)}
               className="w-full bg-[#1A1A1A] dark:bg-white dark:text-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg"
             >
               Tuyệt vời!
               <Check size={18} />
             </button>
          </div>
       </div>
    </div>
  );
};

const LoadingOverlay: React.FC = () => {
  const { isOrdering } = useApp();
  if (!isOrdering) return null;

  return (
    <div className="fixed inset-0 z-[250] bg-black/40 backdrop-blur-sm flex items-center justify-center">
       <div className="bg-white dark:bg-gray-800 p-8 rounded-[32px] shadow-2xl flex flex-col items-center">
          <Loader2 className="text-[#E11145] animate-spin mb-4" size={48} />
          <p className="font-header font-bold text-gray-800 dark:text-white">Đang xử lý đơn hàng...</p>
          <p className="text-xs text-gray-400 mt-2">AI đang soạn email xác nhận cho bạn</p>
       </div>
    </div>
  );
};

const MainLayout: React.FC = () => {
  const { currentPage } = useApp();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home />;
      case 'products': return <Products />;
      case 'shopping': return <Shopping />;
      case 'community': return <Community />;
      case 'profile': return <Profile />;
      case 'product-detail': return <ProductDetail />;
      case 'cart-history': return <CartHistory />;
      case 'search': return <SearchPage />;
      case 'saved': return <Saved />;
      case 'points-history': return <PointsHistory />;
      case 'explore-map': return <ExploreMap />;
      case 'post-detail': return <PostDetail />;
      case 'favorite-stores': return <FavoriteStores />;
      case 'shopping-plans': return <ShoppingPlans />;
      case 'store-detail': return <StoreDetail />;
      case 'checkout-time': return <CheckoutTime />;
      default: return <Home />;
    }
  };

  const showNavAndHeader = !['product-detail', 'shopping', 'cart-history', 'points-history', 'explore-map', 'post-detail', 'favorite-stores', 'shopping-plans', 'checkout-time', 'store-detail'].includes(currentPage);

  return (
    <div className="max-w-md mx-auto bg-[#FDFDFD] dark:bg-gray-900 min-h-screen relative shadow-2xl flex flex-col no-scrollbar transition-colors">
      <SplashScreen />
      <LoadingOverlay />
      <EmailConfirmationModal />
      {!loading && (
        <>
          {showNavAndHeader && <Header />}
          <main className="flex-1 overflow-y-auto no-scrollbar">
            {renderPage()}
          </main>
          {showNavAndHeader && <BottomNav />}
        </>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
};

export default App;
