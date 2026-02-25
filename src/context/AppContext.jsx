import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState(null); // 'student', 'ngo', 'admin'
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState({
    id: 'student_1',
    name: 'Aaryan',
    isVerified: true,
    trustScore: 85,
    walletCash: 1250,
    walletCoins: 450,
    co2Saved: 12.5,
    recoveredMoney: 5400,
    campusRank: 42,
    monthlyReturnTotal: 1200,
  });

  // NGO Specific State
  const [ngoStats, setNgoStats] = useState({
    isOnline: true,
    batchesReady: 3,
    fuelSaved: 12500,
    itemsCollected: 550,
    impactFamilies: 120
  });

  const [receipts, setReceipts] = useState([
    {
      id: 'R-901',
      date: '2026-02-24',
      node: 'Main Library',
      items: 25,
      breakdown: 'Books (20), Pens (5)',
      value: 1250,
      driver: 'Ramesh Kumar',
      status: 'verified'
    },
    {
      id: 'R-902',
      date: '2026-02-22',
      node: 'Hostel A Gate',
      items: 40,
      breakdown: 'Clothes (30), Blankets (10)',
      value: 5000,
      driver: 'Suresh B',
      status: 'verified'
    },
  ]);

  const [topDonors, setTopDonors] = useState([
    { id: 1, name: 'Aaryan Sharma', donations: 124, impact: 98, rank: 'Gold' },
    { id: 2, name: 'Priya Verma', donations: 89, impact: 76, rank: 'Silver' },
    { id: 3, name: 'Rohan Das', donations: 45, impact: 52, rank: 'Bronze' },
  ]);

  const [donorInsights, setDonorInsights] = useState({
    topNode: 'Hostel A Gate',
    topDonor: 'Aaryan Sharma',
    totalDonors: 156
  });

  const [activePass, setActivePass] = useState(null);

  const generatePickupCode = (item) => {
    const pin = Math.floor(1000 + Math.random() * 9000);
    setActivePass({
      pin,
      item: item.name,
      node: item.node || 'Hostel A Gate',
      expiresAt: new Date(Date.now() + 15 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  const [items, setItems] = useState([
    {
      id: 'item_1',
      name: 'iPhone 13 Pro (128GB)',
      description: 'Sierra Blue, 256GB. Verified Battery: 98%. (Circular Inventory)',
      category: 'Electronics',
      condition: 'Like New',
      priceRupee: 55000,
      zone: 'A',
      expiryTime: 1.5, // 1.5 hours left
      sellerId: 'student_1',
      status: 'sold',
      date: '2024-02-20',
      image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'item_2',
      name: 'Keychron K2 Keyboard',
      description: 'Brown switches, RGB. Perfect for campus coding sessions.',
      category: 'Electronics',
      condition: 'Good',
      priceCoins: 450,
      zone: 'B',
      sellerId: 'other',
      status: 'available',
      date: '2024-02-22',
      image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'item_mac_1',
      name: 'MacBook Pro 14" M1 Pro',
      description: '16GB RAM, 512GB SSD. Pristine condition. (Enterprise Grade)',
      category: 'Electronics',
      condition: 'Excellent',
      priceRupee: 115000,
      zone: 'A',
      expiryTime: 12.75, // 12h 45m left
      sellerId: 'other',
      status: 'available',
      date: '2024-02-24',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'item_cl_1',
      name: 'Vintage Oversized Hoodie',
      description: 'Super comfy washed black aesthetic. (Thrift Bazaar)',
      category: 'Clothing',
      condition: 'Like New',
      priceCoins: 300,
      zone: 'B',
      sellerId: 'other',
      status: 'available',
      date: '2024-02-23',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'item_air_2',
      name: 'MacBook Air M2',
      description: '8GB/256GB. Intercepted return - Grade A. Verified. (Circular Inventory)',
      category: 'Electronics',
      condition: 'Mint',
      priceRupee: 72000,
      zone: 'A',
      sellerId: 'system',
      status: 'available',
      date: '2024-02-24',
      image: 'https://images.unsplash.com/photo-1517336712461-8314f923a10d?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'item_cl_2',
      name: 'Straight Fit Light Jeans',
      description: 'Classic denim, size 32. Student listing. (Thrift Bazaar)',
      category: 'Clothing',
      condition: 'Good',
      priceCoins: 250,
      zone: 'B',
      sellerId: 'other',
      status: 'available',
      date: '2024-02-23',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'item_cl_3',
      name: 'Puffer Winter Jacket',
      description: 'Size L, thermal lining. Used for one season. (Thrift Bazaar)',
      category: 'Clothing',
      condition: 'Excellent',
      priceCoins: 800,
      zone: 'B',
      sellerId: 'other',
      status: 'available',
      date: '2024-02-23',
      image: 'https://images.unsplash.com/photo-1539533113208-f6df814166ad?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'item_math_1',
      name: 'Calculus III Solved Notes',
      description: 'Complete handwritten spiral notes. Includes 5 yrs PYQs. (Good Karma)',
      category: 'Books',
      condition: 'Clear',
      priceCoins: 50,
      zone: 'C',
      sellerId: 'other',
      status: 'available',
      date: '2024-02-24',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'item_ds_1',
      name: 'Data Structures Lab Manual',
      description: 'Hardcopy with all C++ codes. (Good Karma)',
      category: 'Books',
      condition: 'Good',
      priceCoins: 30,
      zone: 'C',
      sellerId: 'other',
      status: 'available',
      date: '2024-02-24',
      image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'item_cam_1',
      name: 'Sony ZV-E10 (Body Only)',
      description: 'Perfect for campus vloggers. Under warranty. (Flash Sale)',
      category: 'Electronics',
      condition: 'Mint',
      priceRupee: 42000,
      zone: 'A',
      sellerId: 'student_4',
      status: 'available',
      date: '2024-02-24',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=400',
    }
  ]);

  const [wishlists, setWishlists] = useState([
    {
      id: 'wish_1',
      ngoName: 'Sunshine Foundation',
      category: 'School Bags',
      target: 20,
      current: 24, // OVERFLOW
      urgency: 'High',
      type: 'NGO',
      autoStop: true,
      lat: 40,
      lng: 60,
      address: 'Sector 12'
    },
    {
      id: 'wish_v1',
      ngoName: 'Sunshine Foundation',
      category: 'Sort & Pack Drive',
      target: 10,
      current: 6,
      urgency: 'Medium',
      type: 'VOLUNTEER',
      eventDate: 'This Saturday',
    },
    {
      id: 'wish_2',
      ngoName: 'Govt. Primary School #4',
      category: 'Stationary Kits',
      target: 50,
      current: 10,
      urgency: 'Medium',
      type: 'NGO',
      autoStop: false,
      lat: 41,
      lng: 62,
      address: 'North Bloc'
    },
    {
      id: 'wish_3',
      ngoName: 'Green Earth Trust',
      category: 'Winter Clothing',
      target: 100,
      current: 65,
      urgency: 'Critical',
      type: 'NGO',
      lat: 25,
      lng: 80,
      address: 'South Campus'
    },
  ]);

  const [myOrders, setMyOrders] = useState([
    {
      id: 'ord_101',
      name: 'H&M Cotton Shirt - Blue',
      price: 350,
      status: 'Delivered',
      date: 'Feb 22, 2024',
      image: 'https://images.unsplash.com/photo-1588359348347-9bc6cbb6cf97?auto=format&fit=crop&q=80&w=400',
      intercepted: false
    },
    {
      id: 'ord_102',
      name: 'Skullcandy Headphones',
      price: 1800,
      status: 'Delivered',
      date: 'Feb 20, 2024',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400',
      intercepted: false
    }
  ]);

  const [interceptedItems, setInterceptedItems] = useState([]);

  const interceptOrder = (orderId) => {
    setMyOrders(prev => prev.map(ord =>
      ord.id === orderId ? { ...ord, intercepted: true, status: 'Intercepted (Campus Node)' } : ord
    ));
    const order = myOrders.find(o => o.id === orderId);
    setInterceptedItems(prev => [...prev, { ...order, status: 'Pending Inspector', scanGrade: null, id: `int_${Date.now()}` }]);
  };

  const approveIntercept = (itemId, grade, price) => {
    setInterceptedItems(prev => prev.map(item =>
      item.id === itemId ? { ...item, status: 'Approved', scanGrade: grade, autoPrice: price } : item
    ));
    // Add to Zone A (Flash Sale & Return)
    const item = interceptedItems.find(i => i.id === itemId);
    setItems(prev => [{
      id: `item_${Date.now()}`,
      name: item.name,
      description: `Intercepted e-commerce return. Grade: ${grade}. AI Verified for immediate resale.`,
      category: 'Flash Sale',
      condition: grade,
      priceRupee: price,
      zone: 'A',
      sellerId: 'system',
      status: 'available',
      date: new Date().toISOString().split('T')[0],
      image: item.image
    }, ...prev]);
  };

  const [orderHistory, setOrderHistory] = useState([
    { id: 'ord_1', itemName: 'MacBook Air M1', date: '2024-01-15', price: '₹65,000', status: 'delivered', type: 'buy' },
    { id: 'ord_2', itemName: 'Levi\'s Jeans', date: '2024-02-05', price: '🪙 200', status: 'ready_to_pick', type: 'buy' },
    { id: 'ord_3', itemName: 'Kindle Paperwhite', date: '2024-02-18', price: '₹8,500', status: 'delivered', type: 'buy' },
    { id: 'ord_4', itemName: 'Campus Hoodie', date: '2024-02-23', price: '🪙 400', status: 'pending', type: 'buy' },
  ]);

  const addTransaction = (item) => {
    setOrderHistory(prev => [{
      id: `ord_${Date.now()}`,
      itemName: item.name,
      date: new Date().toISOString().split('T')[0],
      price: item.priceRupee ? `₹${item.priceRupee}` : `🪙 ${item.priceCoins}`,
      status: 'pending',
      type: 'buy'
    }, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      role, setRole,
      activeTab, setActiveTab,
      user, setUser,
      items, setItems,
      wishlists, setWishlists,
      orderHistory, addTransaction,
      myOrders, setMyOrders,
      interceptOrder,
      interceptedItems, setInterceptedItems,
      approveIntercept,
      processReturn: (orderId, useCampusDrop) => {
        if (useCampusDrop && user.monthlyReturnTotal > 5000) {
          return false;
        }
        setMyOrders(prev => prev.map(ord =>
          ord.id === orderId ? { ...ord, status: useCampusDrop ? 'Instant Refund Processed' : 'Returning via Courier' } : ord
        ));
        if (useCampusDrop) {
          setUser(prev => ({ ...prev, walletCoins: prev.walletCoins + 50 }));
        }
        return true;
      },
      redeemCoins: (amount, itemName) => {
        if (user.walletCoins < amount) return false;
        setUser(prev => ({ ...prev, walletCoins: prev.walletCoins - amount }));
        return true;
      },
      GPS_Compare: (userCoords, nodeCoords) => {
        // Mock distance calculation
        const dist = Math.sqrt(Math.pow(userCoords.lat - nodeCoords.lat, 2) + Math.pow(userCoords.lng - nodeCoords.lng, 2));
        return dist < 0.01; // 0.01 degree tolerance (~1km)
      },
      ngoStats,
      toggleNgoOnline: () => setNgoStats(prev => ({ ...prev, isOnline: !prev.isOnline })),
      createPullRequest: (requestData) => {
        setWishlists(prev => [...prev, { id: Date.now(), ...requestData, current: 0, status: 'Active', ngoName: 'Sunshine Foundation', type: 'NGO', address: 'South Campus' }]);
        return true;
      },
      completeNgoPickup: (node) => {
        setNgoStats(prev => ({
          ...prev,
          batchesReady: Math.max(0, prev.batchesReady - 1),
          itemsCollected: prev.itemsCollected + node.collected,
          fuelSaved: prev.fuelSaved + 500
        }));
        setReceipts(prev => [{
          id: `R-${Math.floor(Math.random() * 900) + 100}`,
          date: new Date().toISOString().split('T')[0],
          node: node.name,
          items: node.collected,
          driver: 'Ramesh Kumar',
          status: 'verified'
        }, ...prev]);
        setActivePass(null); // Clear the student pass after pickup
        return true;
      },
      receipts,
      donorInsights,
      topDonors, setTopDonors,
      activePass, setActivePass,
      generatePickupCode
    }}>
      {children}
    </AppContext.Provider>
  );
};
