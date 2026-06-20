import React, { useState } from 'react';

const CATEGORIES = [
  { id: 'all', name: 'All' },
  { id: 'electronics', name: 'Electronics' },
  { id: 'fashion', name: 'Fashion' },
  { id: 'home', name: 'Home' },
  { id: 'books', name: 'Books' },
];

export default function WishlistDemo({
  items,
  onAddItem,
  onDeleteItem,
  onToggleWish,
  onAddToCart,
  onShareItem,
  onOpenAlertModal,
}) {
  const [filter, setFilter] = useState('all');
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemCat, setNewItemCat] = useState('all');

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newItemName.trim()) {
      onAddItem(null); // Will trigger verification toast in App.jsx
      return;
    }
    const price = parseInt(newItemPrice) || 999;
    onAddItem({
      name: newItemName.trim(),
      price,
      cat: newItemCat,
    });
    setNewItemName('');
    setNewItemPrice('');
  };

  const filteredItems = filter === 'all' ? items : items.filter((i) => i.cat === filter);

  return (
    <section className="demo-section" id="demo">
      <div className="sec-label">Live Demo</div>
      <h2 className="sec-title fi-anim">
        My Wishlist <span style={{ color: 'var(--brand)' }}>({items.length} items)</span>
      </h2>
      <p className="sec-sub fi-anim">Tap ❤️ to save, 🛒 to cart, or set price & stock alerts on any item.</p>

      {/* ADD ITEM BAR */}
      <form onSubmit={handleAddSubmit} className="add-bar fi-anim">
        <i className="fa-solid fa-plus" style={{ color: 'var(--brand)', flexShrink: 0 }}></i>
        <input
          type="text"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          placeholder="Item name (e.g. Sony WH-1000XM5)"
        />
        <input
          type="number"
          value={newItemPrice}
          onChange={(e) => setNewItemPrice(e.target.value)}
          placeholder="Price ₹"
          style={{ maxWidth: '110px' }}
        />
        <select
          value={newItemCat}
          onChange={(e) => setNewItemCat(e.target.value)}
          style={{
            padding: '8px 10px',
            background: 'rgba(255, 255, 255, .04)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--r-sm)',
            color: 'var(--text)',
            fontFamily: 'var(--font)',
            fontSize: '.82rem',
            outline: 'none',
          }}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id} style={{ background: 'var(--bg2)' }}>
              {cat.name}
            </option>
          ))}
        </select>
        <button type="submit" className="btn-add">
          <i className="fa-solid fa-plus"></i> Add Item
        </button>
      </form>

      {/* FILTER ROW */}
      <div className="filter-row" id="filterRow">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`ftab ${filter === cat.id ? 'active' : ''}`}
            onClick={() => setFilter(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* ITEMS GRID */}
      <div className="items-grid" id="itemsGrid">
        {filteredItems.length === 0 ? (
          <div style={{ color: 'var(--muted)', fontSize: '.9rem', padding: '2rem', gridColumn: '1 / -1' }}>
            No items in this category yet. Add one above!
          </div>
        ) : (
          filteredItems.map((item) => {
            const pct = Math.round((item.target / item.was) * 100);
            const stockPct = item.stock / item.maxStock;
            const stockColor = stockPct > 0.4 ? '#00b894' : stockPct > 0.1 ? '#fdcb6e' : '#e17055';
            const stockLabel =
              item.stock === 0 ? 'Out of stock' : item.stock < 5 ? `Only ${item.stock} left` : `${item.stock} in stock`;
            const isLow = item.stock < 5;

            return (
              <div key={item.id} className="item-card" id={`card-${item.id}`} data-cat={item.cat}>
                <div
                  className="item-img"
                  style={{
                    background: 'linear-gradient(135deg, rgba(108, 92, 231, .08), rgba(253, 121, 168, .05))',
                  }}
                >
                  <span style={{ position: 'relative', zIndex: 1 }}>{item.emoji}</span>
                  <div className="alert-badge">
                    {item.drop ? (
                      <span className="badge badge-drop">
                        <i className="fa-solid fa-arrow-trend-down"></i> -{item.drop}%
                      </span>
                    ) : null}
                    {isLow && item.stock > 0 ? (
                      <span className="badge badge-stock">
                        <i className="fa-solid fa-fire"></i> Low stock
                      </span>
                    ) : null}
                    {item.stock === 0 ? (
                      <span className="badge badge-stock">
                        <i className="fa-solid fa-ban"></i> Out of stock
                      </span>
                    ) : null}
                    {item.hot ? (
                      <span className="badge badge-hot">
                        <i className="fa-solid fa-bolt"></i> Hot
                      </span>
                    ) : null}
                  </div>
                  <button
                    className={`wish-btn ${item.wishlisted ? 'active' : ''}`}
                    onClick={() => onToggleWish(item.id)}
                  >
                    <i
                      className={`fa-${item.wishlisted ? 'solid' : 'regular'} fa-heart`}
                      style={{ color: item.wishlisted ? '#fd79a8' : 'var(--muted)' }}
                    ></i>
                  </button>
                </div>
                <div className="item-body">
                  <div className="item-name" title={item.name}>
                    {item.name}
                  </div>
                  <div className="item-store">
                    <i className="fa-solid fa-store" style={{ fontSize: '10px' }}></i> {item.store}
                  </div>
                  <div className="price-row">
                    <span className="price-now">₹{item.price.toLocaleString('en-IN')}</span>
                    {item.was ? <span className="price-was">₹{item.was.toLocaleString('en-IN')}</span> : null}
                    {item.drop ? <span className="price-drop-pct">↓{item.drop}%</span> : null}
                  </div>
                  <div className="alert-row">
                    <div className="alert-title">
                      <i className="fa-solid fa-tag" style={{ color: '#00b894' }}></i> Price Alert — Target: ₹
                      {item.target.toLocaleString('en-IN')}
                    </div>
                    <div className="price-alert-bar">
                      <div className="price-alert-fill" style={{ width: `${pct}%` }}></div>
                    </div>
                    <div className="alert-meta">
                      <span>₹{item.target.toLocaleString('en-IN')} target</span>
                      <span style={{ color: item.price <= item.target ? '#00b894' : 'var(--muted)' }}>
                        {item.price <= item.target ? '✅ Target reached!' : `₹${(item.price - item.target).toLocaleString('en-IN')} away`}
                      </span>
                    </div>
                  </div>
                  <div className="alert-row">
                    <div className="alert-title">
                      <i className="fa-solid fa-box" style={{ color: stockColor }}></i> Stock —{' '}
                      <span style={{ color: stockColor }}>{stockLabel}</span>
                    </div>
                    <div className="stock-dots">
                      {Array.from({ length: 10 }, (_, i2) => {
                        const filled = i2 < Math.ceil(stockPct * 10);
                        const cls = !filled ? 'dot-empty' : stockPct > 0.4 ? 'dot-full' : stockPct > 0.15 ? 'dot-med' : 'dot-low';
                        return <div key={i2} className={`dot ${cls}`}></div>;
                      })}
                    </div>
                  </div>
                  <div className="item-actions">
                    <button className="btn-cart" onClick={() => onAddToCart(item.id)}>
                      <i className="fa-solid fa-cart-plus"></i> Add to Cart
                    </button>
                    <button className="btn-share" onClick={() => onShareItem(item.id)} title="Share">
                      <i className="fa-solid fa-share-nodes"></i>
                    </button>
                    <button
                      className="btn-share"
                      onClick={() => onOpenAlertModal(item.id)}
                      title="Set alert"
                      style={{ color: '#fdcb6e', borderColor: 'rgba(253, 203, 110, .3)' }}
                    >
                      <i className="fa-solid fa-bell"></i>
                    </button>
                    <button className="btn-del" onClick={() => onDeleteItem(item.id)} title="Remove">
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
