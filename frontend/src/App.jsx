import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from 
'react-router-dom'
import Login from './pages/login'

import './App.css'

function Home() {
  const [message, setMessage] = useState("Connecting...");
  useEffect(() => {
    fetch("http://localhost:5000/")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Backend connection failed"));
  }, []);

  const products = [
    {
      id: 1,
      name: 'Smartphone',
      price: 15999,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'
    },
    {
      id: 2,
      name: 'Headphones',
      price: 1999,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'
    },
    {
      id: 3,
      name: 'Smart Watch',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'
    }
  ]

  // Store cart products
  const [cart, setCart] = useState([])

  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === product.id
      )

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previousCart, { ...product, quantity: 1 }]
    })

    alert(product.name + ' added to cart!')
  }

  // Calculate total quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity, 0
  )

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  )

  const [showCart, setShowCart] = useState(false)

  return (
    <div>

      <nav className="navbar">
        <h2>ShopSphere</h2>
        <p>{message}</p>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#products">Products</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="/login">Login</a>
        </div>

        <button
          className="cart-btn"
          onClick={() => setShowCart(!showCart)}
        >
          🛒 Cart
          <span className="cart-count">{cartCount}</span>
        </button>

      </nav>

      <section className="hero">
        <h1>Welcome to ShopSphere</h1>
        <p>Discover amazing products at amazing prices.</p>
        <button onClick={() => document.getElementById('products').scrollIntoView()}>
          Shop Now
        </button>
      </section>

      <section className="products" id="products">
        <h2>Featured Products</h2>

        <div className="product-list">

          {products.map((product) => (
            <div className="product" key={product.id}>

              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>

              <p>
                ₹{product.price.toLocaleString('en-IN')}
              </p>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>

            </div>
          ))}

        </div>
      </section>

      {showCart && (
        <section className="cart-panel">

          <h2>My Shopping Cart 🛒</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty!</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <h3>{item.name}</h3>
                  <p>Price: ₹{item.price.toLocaleString('en-IN')}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p>
                    Subtotal: ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>

                  <button
                    onClick={() =>
                      setCart(cart.filter((p) => p.id !== item.id))
                    }
                  >
                    Remove
                  </button>
                </div>
              ))}

              <h3>
                Total: ₹{totalPrice.toLocaleString('en-IN')}
              </h3>
            </>
          )}

        </section>
      )}

    </div>
  )
}

function App() {
  const [message, setMessage] = useState("Connecting...");

  useEffect(() => {
    fetch("http://localhost:5000/")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Backend connection failed"));
    }, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App