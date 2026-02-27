import { useMemo, useState } from 'react';
import { useAppContext } from '../context/AppContext';

const CampusStore = () => {
  const { stores, placeStoreOrder } = useAppContext();
  const [activeStoreId, setActiveStoreId] = useState(
    stores[0]?.id || 'store_stationery'
  );
  const [cart, setCart] = useState([]);
  const [hostelBlock, setHostelBlock] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [isPlacing, setIsPlacing] = useState(false);

  const activeStore = useMemo(
    () => stores.find((s) => s.id === activeStoreId) || stores[0],
    [stores, activeStoreId]
  );

  const products = activeStore?.products || [];

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: Math.max(1, qty) } : p))
        .filter((p) => p.qty > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handlePlaceOrder = async () => {
    if (!activeStore) return;
    if (!hostelBlock || !roomNumber) {
      alert('Please enter hostel block and room number.');
      return;
    }
    if (cart.length === 0) {
      alert('Your store bag is empty.');
      return;
    }
    setIsPlacing(true);
    try {
      await placeStoreOrder(activeStore.id, cart, { hostelBlock, roomNumber });
      setCart([]);
      setHostelBlock('');
      setRoomNumber('');
      alert(
        `Order placed at ${activeStore.name}. Delivery to ${hostelBlock} - ${roomNumber}.`
      );
    } catch (e) {
      alert(e?.message || 'Failed to place order.');
    } finally {
      setIsPlacing(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px 40px 80px' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1
          style={{
            fontSize: '2.4rem',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            marginBottom: '8px',
          }}
        >
          Campus Store.
        </h1>
        <p style={{ color: '#86868b', fontSize: '1.1rem' }}>
          Order from on-campus partners and get delivery to your hostel room.
        </p>
      </header>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr minmax(280px, 1.1fr)',
          gap: '24px',
          alignItems: 'flex-start',
        }}
      >
        {/* Stores + Products */}
        <div>
          {/* Store selector */}
          <div
            className="apple-card"
            style={{
              padding: '16px',
              marginBottom: '24px',
              display: 'flex',
              gap: '12px',
            }}
          >
            {stores.map((store) => (
              <button
                key={store.id}
                onClick={() => setActiveStoreId(store.id)}
                className="btn-apple"
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  fontSize: '0.9rem',
                  background:
                    store.id === activeStore?.id ? '#111827' : '#f3f4f6',
                  color: store.id === activeStore?.id ? 'white' : '#111827',
                }}
              >
                {store.type === 'bakery' ? '🥐' : '✏️'} {store.name}
              </button>
            ))}
          </div>

          {/* Products */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '20px',
            }}
          >
            {products.map((p) => (
              <div
                key={p.id}
                className="apple-card hover-lift"
                style={{ padding: '20px' }}
              >
                <div
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    marginBottom: '4px',
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: '#6b7280',
                    marginBottom: '12px',
                  }}
                >
                  {p.description}
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <span
                    style={{
                      fontWeight: 800,
                      color: '#111827',
                      fontSize: '1.1rem',
                    }}
                  >
                    ₹{p.price}
                  </span>
                  {p.category && (
                    <span
                      className="role-badge"
                      style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}
                    >
                      {p.category}
                    </span>
                  )}
                </div>
                <button
                  className="btn-apple"
                  onClick={() => addToCart(p)}
                  style={{ width: '100%' }}
                >
                  Add to Hostel Bag
                </button>
              </div>
            ))}
            {products.length === 0 && (
              <div
                className="apple-card"
                style={{ padding: '40px', textAlign: 'center', opacity: 0.7 }}
              >
                No products configured yet for this store.
              </div>
            )}
          </div>
        </div>

        {/* Cart + Delivery */}
        <div className="apple-card" style={{ padding: '20px' }}>
          <h3
            style={{
              fontSize: '1.2rem',
              fontWeight: 800,
              marginBottom: '16px',
            }}
          >
            Hostel Delivery Bag
          </h3>

          {cart.length === 0 ? (
            <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>
              Add items from the store to see them here.
            </p>
          ) : (
            <div
              style={{
                maxHeight: '220px',
                overflowY: 'auto',
                marginBottom: '16px',
              }}
            >
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px',
                  }}
                >
                  <div>
                    <div
                      style={{ fontSize: '0.9rem', fontWeight: 600 }}
                    >
                      {item.name}
                    </div>
                    <div
                      style={{
                        fontSize: '0.8rem',
                        color: '#6b7280',
                      }}
                    >
                      ₹{item.price} × {item.qty}
                    </div>
                  </div>
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(e) =>
                      updateQty(item.id, Number(e.target.value) || 1)
                    }
                    style={{
                      width: '60px',
                      padding: '4px 6px',
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          <div style={{ marginBottom: '16px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '0.8rem',
                fontWeight: 700,
                marginBottom: '4px',
              }}
            >
              Hostel Block
            </label>
            <input
              type="text"
              value={hostelBlock}
              onChange={(e) => setHostelBlock(e.target.value)}
              placeholder="e.g. A, B, C..."
              style={{
                width: '100%',
                padding: '8px 10px',
                borderRadius: '10px',
                border: '1px solid #e5e7eb',
                fontSize: '0.9rem',
              }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '0.8rem',
                fontWeight: 700,
                marginBottom: '4px',
              }}
            >
              Room Number
            </label>
            <input
              type="text"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              placeholder="e.g. 304"
              style={{
                width: '100%',
                padding: '8px 10px',
                borderRadius: '10px',
                border: '1px solid #e5e7eb',
                fontSize: '0.9rem',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '12px',
            }}
          >
            <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>
              Total
            </span>
            <span
              style={{ fontWeight: 800, fontSize: '1.3rem', color: '#111827' }}
            >
              ₹{total.toLocaleString()}
            </span>
          </div>

          <button
            className="btn-apple"
            onClick={handlePlaceOrder}
            disabled={isPlacing || cart.length === 0}
            style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
          >
            {isPlacing ? 'Placing order...' : 'Place Hostel Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CampusStore;

