import React, { useState, useEffect } from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import './App.css';

const productsData = [
    { name: 'Chocolates', price: 50, category: 'Groceries', image: 'Chocolate.png' },
    { name: 'Noodles', price: 25, category: 'Groceries', image: 'Noodles.png' },
    { name: 'Sugar', price: 100, category: 'Groceries', image: 'Sugar.png' },
    { name: 'Salt', price: 125, category: 'Groceries', image: 'Salt.png' },
    { name: 'Watch', price: 1089, category: 'Digital Accessories', image: 'Watch.png' },
    { name: 'Washing Machine', price: 7500, category: 'Digital Accessories', image: 'WashingMachine.png' },
    { name: 'Fridge', price: 12000, category: 'Digital Accessories', image: 'Fridge.png' },
    { name: 'TV', price: 20000, category: 'Digital Accessories', image: 'TV.png' },
    { name: 'Pen', price: 10, category: 'Stationery', image: 'Pen.png' },
    { name: 'Pencil', price: 5, category: 'Stationery', image: 'Pencil.png' },
];

function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('user_cart')) || []);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    localStorage.setItem('user_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.name === product.name);
      if (existing) {
        return prev.map(item => item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, id: Date.now(), quantity: 1 }];
    });
  };

  const removeFromCart = (name) => {
    setCart(prev => {
      const item = prev.find(i => i.name === name);
      if (!item) return prev;
      if (item.quantity > 1) {
        return prev.map(i => i.name === name ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.name !== name);
    });
  };

  const handleCheckout = () => {
    if(cart.length === 0) return alert("Your cart is empty!");
    alert("Thank you for your order! This is a demo checkout.");
    setCart([]);
    setIsCartOpen(false);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="app-wrapper">
      <nav className="navbar">
        <div className="logo"><img src="Circle.png" id="img1" alt="Logo" /></div>
        <div className="brand-title"><h2>Online Shopping</h2></div>
        <div className="nav">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Contact</NavLink>
          <div className="cart-trigger" onClick={() => setIsCartOpen(true)}>
            Cart <span id="cart-count">{cartCount}</span>
          </div>
        </div>
      </nav>

      <div id="cart-sidebar" className={`sidebar ${isCartOpen ? 'active' : ''}`}>
        <div className="sidebar-header">
          <h2>Your Cart</h2>
          <button onClick={() => setIsCartOpen(false)} className="close-sidebar-btn">Close</button>
        </div>
        <div id="cart-items">
          {cart.length === 0 ? <p className="empty-msg">Your cart is empty.</p> : cart.map(item => (
            <div className="cart-item" key={item.id}>
              <div>
                <p style={{ fontWeight: 600, margin: 0 }}>{item.name}</p>
                <p style={{ fontSize: '0.8rem', color: '#64748b' }}>₹{item.price} × {item.quantity}</p>
              </div>
              <button className="delete-btn" onClick={() => removeFromCart(item.name)}>−</button>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div id="cart-footer">
            <div className="cart-total-row">
                <span>Total:</span>
                <span>₹{totalValue}</span>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>Proceed to Checkout</button>
            <button className="clear-btn" onClick={() => window.confirm("Clear cart?") && setCart([])}>Clear Cart</button>
          </div>
        )}
      </div>

      <Routes>
        <Route path="/" element={
          <main className="container">
            <div className="filter-bar">
              <input type="text" id="product-search" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="all">All Categories</option>
                <option value="Groceries">Groceries</option>
                <option value="Digital Accessories">Digital Accessories</option>
                <option value="Stationery">Stationery</option>
              </select>
            </div>
            <div className="product-grid">
              {productsData.filter(p => (category === 'all' || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase()))
                .map((p, i) => {
                  const cartItem = cart.find(item => item.name === p.name);
                  const qty = cartItem ? cartItem.quantity : 0;
                  return (
                    <div className="product-card" key={i}>
                      <div className="product-image-container">
                        <img src={p.image} alt={p.name} className="product-img" />
                      </div>
                      <h3>{p.name}</h3>
                      <p className="price-tag">₹{p.price}.00</p>
                      <div className="action-container">
                        {qty === 0 ? (
                          <button className="add-btn" onClick={() => addToCart(p)}>Add to Cart</button>
                        ) : (
                          <div className="qty-controls">
                            <button className="qty-btn" onClick={() => removeFromCart(p.name)}>−</button>
                            <span className="qty-display">{qty}</span>
                            <button className="qty-btn" onClick={() => addToCart(p)}>+</button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </main>
        } />
        
        <Route path="/about" element={
          <main className="container">
            <header className="page-header">
              <h1>About This Project</h1>
            </header>
            <div className="about-card-wrapper">
              <section className="about-minimal-card">
                <p>Made by <span className="highlight-name">M. Manohar</span></p>
                <p className="tech-text">using React and CSS</p>
                <div className="action-links">
                  <Link to="/" className="btn-primary">Back to Shopping</Link>
                </div>
              </section>
            </div>
          </main>
        } />

        <Route path="/contact" element={
          <main className="container">
            <header className="page-header">
              <h1>Any Queries?</h1>
              <p>Contact below for assistance.</p>
            </header>
            <div className="contact-grid">
              <div className="info-box">
                <h3>Bulk Orders</h3>
                <p>Email: abc@gmail.com</p>
                <p>Phone: +91 78xxx xxxxx</p>
              </div>
              <div className="info-box">
                <h3>Returns & Support</h3>
                <p>Email: cba@gmail.com</p>
                <p>Phone: +91 77xxx xxxxx</p>
              </div>
            </div>
          </main>
        } />
      </Routes>
    </div>
  );
}

export default App;