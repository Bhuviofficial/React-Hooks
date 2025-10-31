// src/App.jsx
import React, { useEffect, useState } from "react";
import "./index.css";

const API_URL = "https://fakestoreapi.com/products";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    setFetchError(null);
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          if (Array.isArray(data.products)) setProducts(data.products);
          else setProducts([]);
        } else {
          setProducts(data);
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setFetchError("Failed to load products. Please check the API URL.");
      })
      .finally(() => setLoading(false));
  }, []);
  const handleAddToCart = (product) => {
    const exists = cart.find((c) => c.id === product.id);
    if (exists) {
      alert("Item already added to the cart");
      return;
    }
    setCart((prev) => [
      ...prev,
      {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty: 1,
      },
    ]);
  };
  const handleRemove = (id) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };
  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c))
    );
  };
  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty - 1 } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const totalItems = cart.reduce((s, item) => s + item.qty, 0);
  const totalPrice = cart
    .reduce((s, item) => s + item.qty * Number(item.price), 0)
    .toFixed(2);

  return (
    <div className="app-root">
      <header className="site-header">
        <div className="brand">🛒Bhuvi's shop</div>
        <div className="header-actions">
          <button className="cart-button" onClick={() => setIsCartOpen(true)}>
            🛒 Cart ({totalItems})
          </button>
        </div>
      </header>

      <main>
        {loading && <div className="centered">Loading products...</div>}
        {fetchError && <div className="centered error">{fetchError}</div>}

        {!loading && !fetchError && (
          <section className="product-grid" aria-live="polite">
            {products.length === 0 && (
              <div className="centered">No products found.</div>
            )}
            {products.map((p) => (
              <article className="product-card" key={p.id}>
                <div className="product-image-wrap">
                  <img src={p.image} alt={p.title} className="product-image" />
                </div>
                <h3 className="product-title">{p.title}</h3>
                <div className="product-meta">
                  <div className="price">₹{Number(p.price).toFixed(2)}</div>
                </div>
                <div className="card-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => handleAddToCart(p)}
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      {isCartOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Cart summary"
        >
          <div className="modal-panel">
            <div className="modal-header">
              <h2>
                Order Summary ({totalItems}{" "}
                {totalItems === 1 ? "item" : "items"})
              </h2>
              <button className="close-x" onClick={() => setIsCartOpen(false)}>
                ✕
              </button>
            </div>

            <div className="modal-body">
              {cart.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                <ul className="cart-list">
                  {cart.map((item) => (
                    <li key={item.id} className="cart-item">
                      <div className="cart-left">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="cart-thumb"
                        />
                        <div className="cart-info">
                          <div className="cart-title">{item.title}</div>
                          <div className="cart-price">
                            ₹{Number(item.price).toFixed(2)}
                          </div>
                        </div>
                      </div>

                      <div className="cart-right">
                        <div className="qty-controls">
                          <button
                            className="qty-btn"
                            onClick={() => decreaseQty(item.id)}
                          >
                            -
                          </button>
                          <span className="qty">{item.qty}</span>
                          <button
                            className="qty-btn"
                            onClick={() => increaseQty(item.id)}
                          >
                            +
                          </button>
                        </div>
                        <button
                          className="remove-btn"
                          onClick={() => handleRemove(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="modal-footer">
              <div className="summary">
                <div>Total:</div>
                <div className="total-price">₹{totalPrice}</div>
              </div>
              <div className="footer-actions">
                <button
                  className="btn btn-secondary"
                  onClick={() => setIsCartOpen(false)}
                >
                  Continue shopping
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    alert(
                      cart.length === 0
                        ? "Your cart is empty"
                        : `Proceeding to checkout — total ₹${totalPrice}`
                    );
                  }}
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
