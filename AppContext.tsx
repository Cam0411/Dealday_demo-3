
import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import { 
  Product, CartItem, Order, Page, CommunityPost, 
  User, CartHistoryItem, PointTransaction, MembershipTier,
  ShoppingPlan, StoreFavorite, Store
} from './types';
import { mockProducts, mockCommunityPosts, mockShoppingPlans, mockStoreFavorites, stores } from './mockData';
import { GoogleGenAI } from "@google/genai";

interface AppContextType {
  products: Product[];
  communityPosts: CommunityPost[];
  shoppingPlans: ShoppingPlan[];
  storeFavorites: StoreFavorite[];
  stores: Store[];
  cart: {
    items: CartItem[];
    subtotal: number;
    discount: number;
    pointsDiscount: number;
    pointsUsed: number;
    total: number;
    lastModified: string | null;
  };
  cartHistory: CartHistoryItem[];
  orders: Order[];
  pointsHistory: PointTransaction[];
  wishlist: number[];
  user: User;
  currentPage: Page;
  previousPage: Page;
  selectedProduct: Product | null;
  selectedPost: CommunityPost | null;
  selectedStore: Store | null;
  searchQuery: string;
  selectedCategory: string;
  theme: 'light' | 'dark';
  isOrdering: boolean;
  lastSentEmail: string | null;
  lastRecipientEmail: string | null;
  checkoutData: { phone: string; email: string } | null;
  setLastSentEmail: (email: string | null) => void;
  setCheckoutData: (data: { phone: string; email: string } | null) => void;
  
  // Actions
  setSearchQuery: (q: string) => void;
  setCurrentPage: (p: Page) => void;
  setSelectedProduct: (p: Product | null) => void;
  setSelectedPost: (p: CommunityPost | null) => void;
  setSelectedStore: (s: Store | null) => void;
  setSelectedCategory: (cat: string) => void;
  addToCart: (p: Product, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, q: number) => void;
  applyPointsDiscount: (points: number) => void;
  saveCartToHistory: (status: 'saved' | 'converted_to_order') => void;
  restoreCartFromHistory: (historyId: string) => void;
  deleteCartHistory: (historyId: string) => void;
  clearCart: (saveToHistory?: boolean) => void;
  toggleWishlist: (productId: number) => void;
  placeOrder: (phone: string, email: string, pickupTime: { date: string; slot: string }) => Promise<void>;
  cancelOrder: (orderId: string) => void;
  toggleTheme: () => void;
  addShoppingPlan: (title: string, items: CartItem[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(mockProducts);
  const [communityPosts] = useState<CommunityPost[]>(mockCommunityPosts);
  const [shoppingPlans, setShoppingPlans] = useState<ShoppingPlan[]>(mockShoppingPlans);
  const [storeFavorites] = useState<StoreFavorite[]>(mockStoreFavorites);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isOrdering, setIsOrdering] = useState(false);
  const [lastSentEmail, setLastSentEmail] = useState<string | null>(null);
  const [lastRecipientEmail, setLastRecipientEmail] = useState<string | null>(null);
  const [checkoutData, setCheckoutData] = useState<{ phone: string; email: string } | null>(null);
  
  const [user, setUser] = useState<User>({
    id: 'user_001',
    name: 'Nguyễn Văn A',
    phone: '0901234567',
    email: 'khachhang@example.com',
    points: 120,
    totalPointsEarned: 1200,
    membershipTier: 'SILVER',
    location: {
      address: 'Quận 1, TP.HCM',
      lat: 10.7769,
      lng: 106.7009
    }
  });

  const [cart, setCart] = useState<AppContextType['cart']>({
    items: [],
    subtotal: 0,
    discount: 0,
    pointsDiscount: 0,
    pointsUsed: 0,
    total: 0,
    lastModified: null
  });

  const [cartHistory, setCartHistory] = useState<CartHistoryItem[]>([]);
  const [pointsHistory, setPointsHistory] = useState<PointTransaction[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [currentPage, _setCurrentPage] = useState<Page>('home');
  const [previousPage, setPreviousPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const setCurrentPage = (p: Page) => {
    setPreviousPage(currentPage);
    _setCurrentPage(p);
  };

  const calculateTotals = (items: CartItem[], pointsUsed: number) => {
    const subtotal = items.reduce((acc, it) => acc + (it.product.salePrice * it.quantity), 0);
    const discount = items.reduce((acc, it) => acc + ((it.product.originalPrice - it.product.salePrice) * it.quantity), 0);
    const pointsDiscount = pointsUsed * 1000;
    const total = Math.max(0, subtotal - pointsDiscount);
    return { subtotal, discount, pointsDiscount, total };
  };

  const addToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      let newItems = [...prev.items];
      const existingIdx = newItems.findIndex(item => item.product.id === product.id);
      
      if (existingIdx > -1) {
        newItems[existingIdx] = { ...newItems[existingIdx], quantity: newItems[existingIdx].quantity + quantity };
      } else {
        newItems.push({
          id: `item_${Date.now()}_${product.id}`,
          product,
          quantity,
          addedAt: new Date().toISOString()
        });
      }
      
      const { subtotal, discount, pointsDiscount, total } = calculateTotals(newItems, prev.pointsUsed);
      return { 
        ...prev, 
        items: newItems, 
        subtotal, 
        discount, 
        pointsDiscount, 
        total,
        lastModified: new Date().toISOString() 
      };
    });
  };

  const updateCartQuantity = (itemId: string, delta: number) => {
    setCart(prev => {
      const newItems = prev.items.map(item => {
        if (item.id === itemId) {
          return { ...item, quantity: Math.max(1, item.quantity + delta) };
        }
        return item;
      });
      const { subtotal, discount, pointsDiscount, total } = calculateTotals(newItems, prev.pointsUsed);
      return { ...prev, items: newItems, subtotal, discount, pointsDiscount, total, lastModified: new Date().toISOString() };
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const newItems = prev.items.filter(item => item.id !== itemId);
      const { subtotal, discount, pointsDiscount, total } = calculateTotals(newItems, prev.pointsUsed);
      return { ...prev, items: newItems, subtotal, discount, pointsDiscount, total, lastModified: new Date().toISOString() };
    });
  };

  const applyPointsDiscount = (points: number) => {
    setCart(prev => {
      const pointsToUse = Math.min(points, user.points);
      const { subtotal, discount, pointsDiscount, total } = calculateTotals(prev.items, pointsToUse);
      return { ...prev, pointsUsed: pointsToUse, pointsDiscount, total };
    });
  };

  const saveCartToHistory = (status: 'saved' | 'converted_to_order') => {
    if (cart.items.length === 0) return;
    const historyItem: CartHistoryItem = {
      id: `cart_history_${Date.now()}`,
      items: [...cart.items],
      subtotal: cart.subtotal,
      discount: cart.discount,
      pointsDiscount: cart.pointsDiscount,
      pointsUsed: cart.pointsUsed,
      total: cart.total,
      savedAt: new Date().toISOString(),
      status: status,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    };
    setCartHistory(prev => [historyItem, ...prev].slice(0, 10));
  };

  const restoreCartFromHistory = (historyId: string) => {
    const history = cartHistory.find(h => h.id === historyId);
    if (!history) return;
    setCart({
      items: history.items.map(it => ({ ...it, addedAt: new Date().toISOString() })),
      subtotal: history.subtotal,
      discount: history.discount,
      pointsDiscount: 0,
      pointsUsed: 0,
      total: history.subtotal,
      lastModified: new Date().toISOString()
    });
    setCurrentPage('shopping');
  };

  const deleteCartHistory = (historyId: string) => {
    setCartHistory(prev => prev.filter(h => h.id !== historyId));
  };

  const clearCart = (saveToHistory = true) => {
    if (saveToHistory) saveCartToHistory('saved');
    setCart({ items: [], subtotal: 0, discount: 0, pointsDiscount: 0, pointsUsed: 0, total: 0, lastModified: null });
  };

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
  };

  const calculateTier = (points: number): MembershipTier => {
    if (points >= 5000) return 'PLATINUM';
    if (points >= 2000) return 'GOLD';
    if (points >= 500) return 'SILVER';
    return 'BRONZE';
  };

  const placeOrder = async (phone: string, email: string, pickupTime: { date: string; slot: string }) => {
    if (cart.items.length === 0) return;
    
    setIsOrdering(true);
    const now = new Date();
    const pointsEarned = Math.floor(cart.total / 10000);
    const orderId = `DH${Math.floor(100000 + Math.random() * 900000)}`;

    // Sử dụng Gemini để soạn email
    let aiConfirmationEmail = "";
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const itemsList = cart.items.map(it => `- ${it.product.name} (x${it.quantity}): ${it.product.salePrice.toLocaleString('vi-VN')}đ`).join('\n');
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Bạn là trợ lý ảo của ứng dụng DealDay. Hãy soạn một email xác nhận đơn hàng cực kỳ chuyên nghiệp, thân thiện và hào hứng gửi đến địa chỉ: ${email} dành cho khách hàng ${user.name}.
        Mã đơn hàng: ${orderId}.
        Sản phẩm:
        ${itemsList}
        Tổng tiền: ${cart.total.toLocaleString('vi-VN')}đ.
        Điểm thưởng nhận được: ${pointsEarned}.
        Thời gian nhận: ${pickupTime.date} lúc ${pickupTime.slot}.
        Hãy nhắc khách hàng về hạng hội viên ${user.membershipTier} của họ và cảm ơn họ đã săn deal. Email viết bằng tiếng Việt, có emoji sinh động.`,
      });
      aiConfirmationEmail = response.text || "";
    } catch (error) {
      console.error("AI Email Generation failed:", error);
      aiConfirmationEmail = `Chào ${user.name}, đơn hàng #${orderId} của bạn đã được ghi nhận. Chúng tôi đã gửi chi tiết về email ${email}. Cảm ơn bạn đã mua sắm tại DealDay!`;
    }

    const newOrder: Order = {
      id: orderId,
      items: [...cart.items],
      totalAmount: cart.total,
      discountAmount: cart.discount,
      pointsUsed: cart.pointsUsed,
      pointsEarned: pointsEarned,
      deliveryFee: 0,
      status: 'ordered',
      customerPhone: phone,
      customerEmail: email,
      pickupTime,
      qrCode: `QR_${Date.now()}`,
      createdAt: now.toISOString(),
      timeline: [{ status: 'ordered', time: now.toLocaleTimeString(), label: 'Đã đặt hàng thành công' }],
      confirmationEmail: aiConfirmationEmail
    };

    const transactions: PointTransaction[] = [];
    if (cart.pointsUsed > 0) {
      transactions.push({
        id: `point_${Date.now()}_redeem`,
        type: 'REDEEM',
        amount: -cart.pointsUsed,
        orderId: orderId,
        description: `Dùng điểm cho đơn #${orderId}`,
        timestamp: now.toISOString()
      });
    }
    transactions.push({
      id: `point_${Date.now()}_earn`,
      type: 'EARN',
      amount: pointsEarned,
      orderId: orderId,
      description: `Thưởng từ đơn #${orderId}`,
      timestamp: now.toISOString()
    });

    setPointsHistory(prev => [...transactions, ...prev]);
    setUser(prev => {
      const newTotalEarned = prev.totalPointsEarned + pointsEarned;
      return {
        ...prev,
        points: prev.points - cart.pointsUsed + pointsEarned,
        totalPointsEarned: newTotalEarned,
        membershipTier: calculateTier(newTotalEarned),
        phone: phone,
        email: email
      };
    });

    setOrders(prev => [newOrder, ...prev]);
    setLastRecipientEmail(email);
    setLastSentEmail(aiConfirmationEmail);
    clearCart(false);
    setIsOrdering(false);
    setCurrentPage('profile');
  };

  const cancelOrder = (orderId: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'cancelled' } : o));
  };

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const addShoppingPlan = (title: string, items: CartItem[]) => {
    const newPlan: ShoppingPlan = {
      id: `plan_${Date.now()}`,
      title,
      date: new Date().toLocaleDateString('vi-VN'),
      remainingTime: 'Hôm nay',
      countdown: '',
      productIcons: items.slice(0, 3).map(() => '📦'),
      productCount: items.length,
      color: 'bg-purple-100'
    };
    setShoppingPlans(prev => [newPlan, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      products, communityPosts, shoppingPlans, storeFavorites, stores, cart, cartHistory, orders, pointsHistory, wishlist, user, currentPage, previousPage, selectedProduct, selectedPost, selectedStore, searchQuery, theme, selectedCategory,
      isOrdering, lastSentEmail, lastRecipientEmail, checkoutData, setLastSentEmail, setCheckoutData,
      setSearchQuery, setCurrentPage, setSelectedProduct, setSelectedPost, setSelectedStore, addToCart, removeFromCart, updateCartQuantity, 
      applyPointsDiscount, saveCartToHistory, restoreCartFromHistory, deleteCartHistory, clearCart,
      toggleWishlist, placeOrder, cancelOrder, toggleTheme, setSelectedCategory, addShoppingPlan
    }}>
      <div className={theme === 'dark' ? 'dark' : ''}>
        {children}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
