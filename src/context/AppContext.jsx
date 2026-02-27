import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage('cc_v7_user', null);

  const [items, setItems] = useLocalStorage('cc_v7_items', [
    { id: 'it_101', title: 'Omega First-Year Mini Drafter (Official)', price: 450, type: 'flash', status: 'ACTIVE', condition: 'Like New', proofOfBill: true, returnDeadline: '2026-03-05', image: 'https://images.unsplash.com/photo-1620023419086-45ef42306d15?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_102', title: 'SIT Laboratory Coat (Size L)', price: 200, type: 'thrift', status: 'ACTIVE', condition: 'Good', proofOfBill: false, image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_103', title: 'Basic Electrical Engineering (Mittle & Mittal)', price: 300, type: 'flash', status: 'ACTIVE', condition: 'Like New', proofOfBill: true, returnDeadline: '2026-03-10', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_104', title: 'TI-36X Pro Engineering Calculator', price: 1500, type: 'thrift', status: 'ACTIVE', condition: 'Excellent', proofOfBill: true, image: 'https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_105', title: 'Engineering Graphics Workbook (Unused)', price: 150, type: 'flash', status: 'ACTIVE', condition: 'New', proofOfBill: false, returnDeadline: '2026-03-01', image: 'https://images.unsplash.com/photo-1603484477859-abe6a73f9366?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_106', title: 'Philips 20W Pedestal Fan (Hostel)', price: 800, type: 'thrift', status: 'ACTIVE', condition: 'Good', proofOfBill: false, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_107', title: 'Digital Multimeter (MAS830L)', price: 400, type: 'thrift', status: 'ACTIVE', condition: 'Good', proofOfBill: true, image: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&q=80&w=400' },
    { id: 'it_108', title: 'C Programming for Problem Solving (Balagurusamy)', price: 250, type: 'flash', status: 'PENDING_ADMIN', condition: 'Fair', proofOfBill: false, returnDeadline: '2026-03-15', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=400' }
  ]);

  const [missions, setMissions] = useLocalStorage('cc_v7_missions', [
    { id: 'miss_1', ngoName: 'SIT Robin Hood Army', title: 'Excess Hostel Meal Distribution', target: 50, collected: 42, status: 'ACTIVE', lat: 17.3850, lng: 78.4867 },
    { id: 'miss_2', ngoName: 'Hyderabad Youth Drive', title: 'Lake Cleaning Volunteer Drive', target: 30, collected: 12, status: 'ACTIVE', lat: 17.4200, lng: 78.4500 },
    { id: 'miss_3', ngoName: 'Goonj Hyderabad Chapter', title: 'Engineering Textbook Donation', target: 150, collected: 142, status: 'ACTIVE', lat: 17.4500, lng: 78.4000 },
    { id: 'miss_4', ngoName: 'SIT Volunteers Group', title: 'Winter Blanket Drive (Nampally)', target: 25, collected: 0, status: 'PENDING_ADMIN', lat: 17.4000, lng: 78.4800 }
  ]);

  const [orders, setOrders] = useLocalStorage('cc_v7_orders', []);
  const [requests, setRequests] = useLocalStorage('cc_v7_requests', [
    { id: 'req_1', userId: 'u_1', userName: 'Arjun K.', title: 'Mini Drafter & Board for EG Exam', status: 'OPEN', timestamp: Date.now() - 7200000 },
    { id: 'req_2', userId: 'u_2', userName: 'Anjali P.', title: 'Extension Board (Min 4 Sockets)', status: 'OPEN', timestamp: Date.now() - 18000000 }
  ]);

  const loginAsRole = (role) => {
    const newUser = {
      id: `u_${role}_${Date.now()}`,
      role: role,
      karmaCoins: 350,
      volunteerHours: 12,
      co2Saved: 12.5,
      campusRank: 42,
      name: role.charAt(0).toUpperCase() + role.slice(1) + " Demo"
    };
    setUser(newUser);
  };

  const logout = () => setUser(null);

  const createItem = (itemData) => {
    const newItem = {
      id: `it_${Date.now()}`,
      ...itemData,
      status: 'PENDING_ADMIN',
      sellerId: user?.id,
      image: itemData.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400'
    };
    setItems(prev => [...prev, newItem]);
    return newItem;
  };

  const createMission = (missionData) => {
    const newMission = {
      id: `miss_${Date.now()}`,
      ...missionData,
      collected: 0,
      status: 'PENDING_ADMIN'
    };
    setMissions(prev => [...prev, newMission]);
    return newMission;
  };

  const createRequest = (title) => {
    if (!user) return;
    const newRequest = {
      id: `req_${Date.now()}`,
      userId: user.id,
      userName: user.name,
      title: title,
      status: 'OPEN',
      timestamp: Date.now()
    };
    setRequests(prev => [...prev, newRequest]);
  };

  const checkout = (cartItems, paymentMode) => {
    const batchPin = Math.floor(1000 + Math.random() * 9000).toString();
    const batchId = `batch_${Date.now()}`;
    const reservationExpiry = Date.now() + 24 * 60 * 60 * 1000;

    const newOrders = cartItems.map(item => ({
      id: `ord_${Math.random().toString(36).substr(2, 9)}`,
      batchId,
      itemId: item.id,
      buyerId: user?.id,
      pin: batchPin,
      status: 'PENDING_HANDOVER',
      paymentMode,
      reservationExpiry
    }));

    setOrders(prev => [...prev, ...newOrders]);
    const itemIds = cartItems.map(i => i.id);
    setItems(prev => prev.map(i => itemIds.includes(i.id) ? { ...i, status: 'RESERVED' } : i));
    return { batchPin, batchId };
  };

  const verifyPin = (pinValue) => {
    const matchingOrders = orders.filter(o => o.pin === pinValue && o.status === 'PENDING_HANDOVER');
    if (matchingOrders.length === 0) return false;

    const orderIds = matchingOrders.map(o => o.id);
    setOrders(prev => prev.map(o => orderIds.includes(o.id) ? { ...o, status: 'COMPLETED' } : o));

    const itemIds = matchingOrders.map(o => o.itemId);
    const completedItems = items.filter(i => itemIds.includes(i.id));

    setItems(prev => prev.map(i => itemIds.includes(i.id) ? { ...i, status: 'COMPLETED' } : i));

    completedItems.forEach(item => {
      if (item.type === 'donate' && item.missionId) {
        setMissions(prev => prev.map(m => m.id === item.missionId ? { ...m, collected: m.collected + 1 } : m));
      }
    });

    setUser(prev => ({
      ...prev,
      karmaCoins: prev.karmaCoins + (matchingOrders.length * 50),
      volunteerHours: prev.volunteerHours + (matchingOrders.filter(o => {
        const item = items.find(i => i.id === o.itemId);
        return item?.type === 'donate';
      }).length * 2),
      co2Saved: Number((prev.co2Saved + (matchingOrders.length * 2.5)).toFixed(1))
    }));

    return true;
  };

  const approveItem = (itemId) => {
    setItems(prev => prev.map(i => i.id === itemId ? { ...i, status: 'ACTIVE' } : i));
  };

  // NEW: Reject an item
  const rejectItem = (itemId) => {
    setItems(prev => prev.filter(i => i.id !== itemId));
  };

  const approveMission = (missionId) => {
    setMissions(prev => prev.map(m => m.id === missionId ? { ...m, status: 'ACTIVE' } : m));
  };

  // NEW: Dismiss a mission
  const dismissMission = (missionId) => {
    setMissions(prev => prev.filter(m => m.id !== missionId));
  };

  return (
    <AppContext.Provider value={{
      user, loginAsRole, logout,
      items, setItems, createItem, approveItem, rejectItem,
      missions, setMissions, createMission, approveMission, dismissMission,
      orders, setOrders, checkout,
      requests, createRequest,
      verifyPin
    }}>
      {children}
    </AppContext.Provider>
  );
};