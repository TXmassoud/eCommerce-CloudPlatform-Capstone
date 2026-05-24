import React, { useEffect, useState } from "react";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://127.0.0.1:5000";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [fullName, setFullName] = useState("Masoud Alviri");
  const [email, setEmail] = useState("student@example.com");
  const [password, setPassword] = useState("Password123");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/products`)
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch(() => setMessage("Could not connect to backend API."));
  }, []);

  const registerUser = () => {
    fetch(`${API_BASE_URL}/api/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        full_name: fullName,
        email: email,
        password: password
      })
    })
      .then((response) => response.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Registration request failed."));
  };

  const loginUser = () => {
    fetch(`${API_BASE_URL}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email,
        password: password
      })
    })
      .then((response) => response.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Login request failed."));
  };

  const addToCart = (product) => {
    fetch(`${API_BASE_URL}/api/cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    })
      .then((response) => response.json())
      .then((data) => {
        setCart(data.cart || []);
        setMessage(data.message);
      })
      .catch(() => setMessage("Add to cart request failed."));
  };

  const placeOrder = () => {
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    fetch(`${API_BASE_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ total: total })
    })
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message);
        if (data.order) {
          setCart([]);
        }
      })
      .catch(() => setMessage("Order request failed."));
  };

  return (
    <div className="page">
      <header className="header">
        <h1>E-Commerce Cloud Platform</h1>
        <p>React frontend connected to Python Flask backend API.</p>
      </header>

      {message && <div className="message">{message}</div>}

      <section className="card">
        <h2>User Registration / Login</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="button-row">
          <button onClick={registerUser}>Register</button>
          <button onClick={loginUser}>Login</button>
        </div>
      </section>

      <section className="card">
        <h2>Products</h2>

        <div className="products">
          {products.map((product) => (
            <div key={product.id} className="product">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p className="price">${product.price.toFixed(2)}</p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          cart.map((item, index) => (
            <p key={index}>
              {item.name} - ${item.price.toFixed(2)}
            </p>
          ))
        )}

        <h3>Total: ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</h3>
        <button onClick={placeOrder}>Place Order</button>
      </section>
    </div>
  );
}

export default App;
