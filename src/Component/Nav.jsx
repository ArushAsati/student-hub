
import React from 'react';
import { Link } from 'react-router-dom';
  
function Nav() {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        Student<span>Hub.</span>
      </Link>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search books, products, rooms..."
        />
        <button>🔍</button>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login" className="login-btn">Login</Link>
        <Link to="/sell" className="login-btn">Sell</Link>
      </div>

    </nav>
  );
}

export default Nav;

