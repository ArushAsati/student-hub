
import React from 'react';
import { Link } from 'react-router-dom';

function Main() {

  const categories = [
    { icon: "📚", name: "Books" },
    { icon: "💻", name: "Electronics" },
    { icon: "🪑", name: "Furniture" },
    { icon: "🏠", name: "Room Rental" },
    { icon: "🍱", name: "Tiffin Service" },
    { icon: "👕", name: "Clothing" }
  ];

  const products = [
    {
      name: "Engineering Books",
      price: "₹299",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500"
    },
    {
      name: "Laptop",
      price: "₹15,000",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },
    {
      name: "Study Table",
      price: "₹1,200",
      image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=500"
    }
  ];

  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero-section">

        <div className="hero-text">
          <h1>
            Everything Students
            <span> Need in One Place.</span>
          </h1>

          <p>
            Buy. Sell. Rent. Eat.
            Your complete student marketplace.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="shop-btn">
              Shop Now
            </Link>

            <Link to="/categories" className="explore-btn">
              Explore Categories
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800"
            alt="Students studying together"
          />
        </div>

      </section>

      <section className="home-categories">

        <div className="section-heading">
          <h2>Popular Categories</h2>
          <p>Explore everything you need as a student</p>
        </div>

        <div className="category-list">

          {categories.map((item, index) => (
            <Link
              to="/categories"
              className="home-category-card"
              key={index}
            >
              <h1>{item.icon}</h1>
              <h3>{item.name}</h3>
            </Link>
          ))}

        </div>

      </section>

      <section className="featured-section">

        <div className="section-heading">
          <h2>Featured Products</h2>
          <p>Best products at affordable prices</p>
        </div>

        <div className="featured-grid">

          {products.map((item, index) => (
            <div className="featured-card" key={index}>

              <img src={item.image} alt={item.name} />

              <div className="featured-details">
                <h3>{item.name}</h3>
                <h2>{item.price}</h2>

                <Link to="/products">
                  View Product →
                </Link>
               
              </div>

            </div>
          ))}

        </div>

        <div className="view-all">
          <Link to="/products">View All Products →</Link>
        </div>

      </section>

      <section className="services-section">

        <div className="section-heading">
          <h2>Student Services</h2>
          <p>Everything to make student life easier</p>
        </div>

        <div className="services-grid">

          <div className="service-card">
            <h1>🏠</h1>
            <h3>Room Rental</h3>
            <p>Find affordable rooms near your college.</p>
                    <Link to="/room">Explore Now →</Link>

          </div>

          <div className="service-card">
            <h1>🍱</h1>
            <h3>Tiffin Services</h3>
            <p>Find affordable and healthy food services.</p>
            <Link to="/Tiffin">Explore Now →</Link>
          </div>

        </div>

      </section>

      <section className="why-section">

        <h2>Why Choose Student Marketplace?</h2>

        <div className="why-grid">

          <div>
            <h1>💰</h1>
            <h3>Affordable Prices</h3>
            <p>Student-friendly pricing.</p>
          </div>

          <div>
            <h1>🤝</h1>
            <h3>Easy Connection</h3>
            <p>Connect with other students.</p>
          </div>

          <div>
            <h1>🛍️</h1>
            <h3>Easy Shopping</h3>
            <p>Buy and sell in one place.</p>
          </div>

        </div>

      </section>




    </div>
  );
}

export default Main;

