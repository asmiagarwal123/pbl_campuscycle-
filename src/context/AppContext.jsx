import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('cc_token') || '');
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('cc_user');
    return raw ? JSON.parse(raw) : null;
  });

  const [items, setItems] = useState([]);
  const [missions, setMissions] = useState([]);
  const [orders, setOrders] = useState([]);
  const [requests, setRequests] = useState([]);
  const [stores, setStores] = useState([]);
  const [storeOrders, setStoreOrders] = useState([]);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  const authHeader = useMemo(() => {
    return token ? { Authorization: `Bearer ${token}` } : {};
  }, [token]);

  const apiFetch = async (path, options = {}) => {
    const res = await fetch(path, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
        ...authHeader,
      },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data?.error || `Request failed (${res.status})`;
      throw new Error(msg);
    }
    return data;
  };

  const refreshAll = async (role) => {
    const [itemsRes, missionsRes, requestsRes, ordersRes, storesRes, storeOrdersRes] =
      await Promise.all([
      apiFetch('/api/items'),
      apiFetch('/api/missions'),
      apiFetch('/api/requests'),
      role ? apiFetch('/api/orders') : Promise.resolve({ orders: [] }),
      role ? apiFetch('/api/stores') : Promise.resolve({ stores: [] }),
      role === 'admin'
        ? apiFetch('/api/store-orders')
        : Promise.resolve({ orders: [] }),
    ]);
    setItems(itemsRes.items || []);
    setMissions(missionsRes.missions || []);
    setRequests(requestsRes.requests || []);
    setOrders(ordersRes.orders || []);
    setStores(storesRes.stores || []);
    setStoreOrders(storeOrdersRes.orders || []);
  };

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        if (!token) {
          if (!cancelled) setIsBootstrapping(false);
          return;
        }
        const me = await apiFetch('/api/auth/me');
        if (cancelled) return;
        setUser(me.user);
        localStorage.setItem('cc_user', JSON.stringify(me.user));
        await refreshAll(me.user.role);
      } catch {
        // token invalid/expired: clear local session
        localStorage.removeItem('cc_token');
        localStorage.removeItem('cc_user');
        if (!cancelled) {
          setToken('');
          setUser(null);
        }
      } finally {
        if (!cancelled) setIsBootstrapping(false);
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loginAsRole = async (role, email, password) => {
    let res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role, email, password }),
    });
    let data = await res.json().catch(() => ({}));

    // Auto-register on first login if user doesn't exist yet
    if (res.status === 404) {
      res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, email, password }),
      });
      data = await res.json().catch(() => ({}));
    }

    if (!res.ok) throw new Error(data?.error || `Login failed (${res.status})`);
    const { token: newToken, user: newUser } = data;
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('cc_token', newToken);
    localStorage.setItem('cc_user', JSON.stringify(newUser));
    await refreshAll(newUser.role);
  };

  const logout = () => {
    localStorage.removeItem('cc_token');
    localStorage.removeItem('cc_user');
    setToken('');
    setUser(null);
    setItems([]);
    setMissions([]);
    setOrders([]);
    setRequests([]);
  };

  const createItem = async (itemData) => {
    const res = await apiFetch('/api/items', {
      method: 'POST',
      body: JSON.stringify(itemData),
    });
    await refreshAll(user?.role);
    return res.item;
  };

  const createMission = async (missionData) => {
    const res = await apiFetch('/api/missions', {
      method: 'POST',
      body: JSON.stringify(missionData),
    });
    await refreshAll(user?.role);
    return res.mission;
  };

  const createRequest = async (title) => {
    if (!user) return;
    await apiFetch('/api/requests', {
      method: 'POST',
      body: JSON.stringify({ title }),
    });
    await refreshAll(user?.role);
  };

  const checkout = async (cartItems, paymentMode) => {
    const itemIds = cartItems.map((i) => i.id);
    const res = await apiFetch('/api/orders/checkout', {
      method: 'POST',
      body: JSON.stringify({ itemIds, paymentMode }),
    });
    await refreshAll(user?.role);
    return res;
  };

  const placeStoreOrder = async (storeId, cartItems, delivery) => {
    const itemsPayload = cartItems.map((ci) => ({
      productId: ci.id,
      qty: ci.qty || 1,
    }));
    const res = await apiFetch('/api/store-orders', {
      method: 'POST',
      body: JSON.stringify({
        storeId,
        items: itemsPayload,
        hostelBlock: delivery.hostelBlock,
        roomNumber: delivery.roomNumber,
      }),
    });
    await refreshAll(user?.role);
    return res.order;
  };

  const verifyPin = async (pinValue) => {
    const res = await apiFetch('/api/orders/verify-pin', {
      method: 'POST',
      body: JSON.stringify({ pin: pinValue }),
    });
    if (res.success) {
      // refresh user stats and global state
      const me = await apiFetch('/api/auth/me');
      setUser(me.user);
      localStorage.setItem('cc_user', JSON.stringify(me.user));
      await refreshAll(user?.role);
      return true;
    }
    await refreshAll(user?.role);
    return false;
  };

  const approveItem = async (itemId) => {
    await apiFetch(`/api/admin/items/${itemId}/approve`, { method: 'POST' });
    await refreshAll(user?.role);
  };

  const rejectItem = async (itemId) => {
    await apiFetch(`/api/admin/items/${itemId}`, { method: 'DELETE' });
    await refreshAll(user?.role);
  };

  const approveMission = async (missionId) => {
    await apiFetch(`/api/admin/missions/${missionId}/approve`, { method: 'POST' });
    await refreshAll(user?.role);
  };

  const dismissMission = async (missionId) => {
    await apiFetch(`/api/admin/missions/${missionId}`, { method: 'DELETE' });
    await refreshAll(user?.role);
  };

  return (
    <AppContext.Provider value={{
      user,
      token,
      isBootstrapping,
      loginAsRole,
      logout,

      items,
      createItem,
      approveItem,
      rejectItem,

      missions,
      createMission,
      approveMission,
      dismissMission,

      orders,
      checkout,

      stores,
      storeOrders,
      placeStoreOrder,

      requests,
      createRequest,

      verifyPin,
    }}>
      {children}
    </AppContext.Provider>
  );
};