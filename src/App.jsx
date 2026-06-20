import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Ticker from './components/Ticker';
import Hero from './components/Hero';
import AuthCard from './components/AuthCard';
import WishlistDemo from './components/WishlistDemo';
import AlertsPanel from './components/AlertsPanel';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Modules from './components/Modules';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Modal from './components/Modal';

const DEFAULT_ITEMS = [
  {
    id: 1,
    name: 'Sony WH-1000XM5',
    store: 'Amazon',
    cat: 'electronics',
    emoji: '🎧',
    price: 24990,
    was: 32990,
    target: 22000,
    stock: 8,
    maxStock: 50,
    drop: 24,
    alerts: ['price', 'stock'],
    wishlisted: true,
    hot: true,
  },
  {
    id: 2,
    name: 'Apple AirPods Pro 2',
    store: 'Flipkart',
    cat: 'electronics',
    emoji: '🎵',
    price: 19900,
    was: 24900,
    target: 18000,
    stock: 3,
    maxStock: 30,
    drop: 20,
    alerts: ['price', 'stock'],
    wishlisted: true,
    hot: true,
  },
  {
    id: 3,
    name: 'Nike Air Max 270',
    store: 'Nike',
    cat: 'fashion',
    emoji: '👟',
    price: 8995,
    was: 9995,
    target: 7500,
    stock: 22,
    maxStock: 100,
    drop: 10,
    alerts: ['price'],
    wishlisted: false,
  },
  {
    id: 4,
    name: 'Atomic Habits',
    store: 'Amazon',
    cat: 'books',
    emoji: '📚',
    price: 299,
    was: 399,
    target: 250,
    stock: 45,
    maxStock: 200,
    drop: 25,
    alerts: ['price'],
    wishlisted: true,
  },
  {
    id: 5,
    name: 'Dyson V12 Vacuum',
    store: 'Dyson',
    cat: 'home',
    emoji: '🌀',
    price: 39900,
    was: 52000,
    target: 35000,
    stock: 5,
    maxStock: 20,
    drop: 23,
    alerts: ['price', 'stock'],
    wishlisted: false,
    hot: true,
  },
  {
    id: 6,
    name: 'Samsung 65" QLED TV',
    store: 'Samsung',
    cat: 'electronics',
    emoji: '📺',
    price: 89990,
    was: 109990,
    target: 80000,
    stock: 2,
    maxStock: 15,
    drop: 18,
    alerts: ['stock'],
    wishlisted: true,
  },
  {
    id: 7,
    name: "Levi's 501 Jeans",
    store: 'Myntra',
    cat: 'fashion',
    emoji: '👖',
    price: 2699,
    was: 3499,
    target: 2200,
    stock: 14,
    maxStock: 60,
    drop: 23,
    alerts: ['price'],
    wishlisted: false,
  },
  {
    id: 8,
    name: 'Philips Air Fryer',
    store: 'Flipkart',
    cat: 'home',
    emoji: '🍳',
    price: 6499,
    was: 8999,
    target: 5500,
    stock: 0,
    maxStock: 40,
    drop: 28,
    alerts: ['stock'],
    wishlisted: true,
  },
];

export default function App() {
  // Wishlist Items State
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('wl_items');
    return saved ? JSON.parse(saved) : DEFAULT_ITEMS;
  });

  // UI Panel & Auth tab state
  const [activeTab, setActiveTab] = useState('login');

  // Toast message state
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  const toastTimerRef = useRef(null);

  // Modal target configurations
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalItemId, setModalItemId] = useState(null);

  const showToast = (message, type = 'info') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ show: true, message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast({ show: false, message: '', type: 'info' });
    }, 3200);
  };

  // Sync state modifications to LocalStorage
  const updateItemsAndStorage = (newItems) => {
    setItems(newItems);
    localStorage.setItem('wl_items', JSON.stringify(newItems));
  };

  // Card list click handlers
  const handleToggleWish = (id) => {
    const updated = items.map((item) => {
      if (item.id === id) {
        const nextWish = !item.wishlisted;
        showToast(nextWish ? '❤️ Added to wishlist' : '💔 Removed from wishlist', 'info');
        return { ...item, wishlisted: nextWish };
      }
      return item;
    });
    updateItemsAndStorage(updated);
  };

  const handleAddToCart = (id) => {
    const item = items.find((i) => i.id === id);
    if (item) {
      showToast(`🛒 ${item.name} added to cart!`, 'success');
    }
  };

  const handleShareItem = (id) => {
    const item = items.find((i) => i.id === id);
    if (item) {
      const url = window.location.href + '#item-' + id;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url)
          .then(() => showToast(`🔗 Link copied for ${item.name}`, 'info'))
          .catch(() => showToast('⚠️ Could not copy link to clipboard', 'error'));
      } else {
        showToast(`🔗 Link copied for ${item.name}`, 'info');
      }
    }
  };

  const handleDeleteItem = (id) => {
    const updated = items.filter((item) => item.id !== id);
    updateItemsAndStorage(updated);
    showToast('🗑️ Item removed', 'error');
  };

  const handleAddItem = (itemData) => {
    if (!itemData) {
      showToast('⚠️ Enter an item name', 'error');
      return;
    }
    const { name, price, cat } = itemData;
    const emojis = {
      electronics: '💻',
      fashion: '👗',
      home: '🏠',
      books: '📖',
      all: '🛍️',
    };
    const newItem = {
      id: Date.now(),
      name,
      store: 'Custom',
      cat: cat === 'all' ? 'electronics' : cat,
      emoji: emojis[cat] || '🛍️',
      price,
      was: Math.round(price * 1.2),
      target: Math.round(price * 0.85),
      stock: Math.floor(Math.random() * 40) + 5,
      maxStock: 50,
      drop: Math.floor(Math.random() * 20) + 5,
      alerts: ['price'],
      wishlisted: true,
      hot: false,
    };
    const updated = [...items, newItem];
    updateItemsAndStorage(updated);
    showToast('✅ Item added to wishlist!', 'success');

    // Scroll smoothly to demo section
    setTimeout(() => {
      const demoSec = document.getElementById('demo');
      if (demoSec) {
        demoSec.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Price target alerts Modal controllers
  const handleOpenAlertModal = (id) => {
    setModalItemId(id);
    setIsModalOpen(true);
  };

  const handleCloseAlertModal = () => {
    setIsModalOpen(false);
    setModalItemId(null);
  };

  const handleSaveAlert = (targetPrice) => {
    if (!targetPrice) {
      showToast('⚠️ Enter a target price', 'error');
      return;
    }
    const updated = items.map((item) => {
      if (item.id === modalItemId) {
        return { ...item, target: targetPrice };
      }
      return item;
    });
    updateItemsAndStorage(updated);
    handleCloseAlertModal();
    showToast(`🔔 Alert set! We'll notify you at ₹${targetPrice.toLocaleString('en-IN')}`, 'success');
  };

  // Fade-in Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('vis');
          }
        });
      },
      { threshold: 0.08 }
    );

    const targets = document.querySelectorAll('.fi-anim');
    targets.forEach((target) => observer.observe(target));

    return () => {
      targets.forEach((target) => observer.unobserve(target));
    };
  }, [items]); // Re-observe whenever list changes to support newly added cards

  // Live Price Simulation timer
  useEffect(() => {
    const priceInterval = setInterval(() => {
      setItems((prevItems) => {
        if (prevItems.length === 0) return prevItems;
        const idx = Math.floor(Math.random() * prevItems.length);
        const change = Math.floor(Math.random() * 300) - 150;
        const newItems = prevItems.map((item, index) => {
          if (index === idx) {
            const newPrice = Math.max(100, item.price + change);
            return { ...item, price: newPrice };
          }
          return item;
        });
        localStorage.setItem('wl_items', JSON.stringify(newItems));
        return newItems;
      });
    }, 8000);

    return () => {
      clearInterval(priceInterval);
    };
  }, []);

  const activeItem = items.find((i) => i.id === modalItemId);

  return (
    <>
      <Navbar showToast={showToast} onSwitchTab={setActiveTab} />
      <Ticker />
      <Hero>
        <AuthCard activeTab={activeTab} setActiveTab={setActiveTab} showToast={showToast} />
      </Hero>
      <WishlistDemo
        items={items}
        onAddItem={handleAddItem}
        onDeleteItem={handleDeleteItem}
        onToggleWish={handleToggleWish}
        onAddToCart={handleAddToCart}
        onShareItem={handleShareItem}
        onOpenAlertModal={handleOpenAlertModal}
      />
      <AlertsPanel showToast={showToast} />
      <Features />
      <HowItWorks />
      <Modules />
      <CTA onSwitchTab={setActiveTab} />
      <Footer />

      {/* Global Toast component */}
      <Toast toast={toast} />

      {/* Target Price Alert Configuration Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseAlertModal}
        onSave={handleSaveAlert}
        item={activeItem}
      />
    </>
  );
}
