
import React from 'react';
import { Link } from 'react-router-dom';

function Electronics() {

  const products = [
    {
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853',
      category: 'Laptop',
      name: 'HP Laptop',
      price: '₹25,000'
    },
    {
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
      category: 'Mobile',
      name: 'Smartphone',
      price: '₹12,000'
    },
    {
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
      category: 'Accessories',
      name: 'Wireless Headphones',
      price: '₹1,500'
    },
    {
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
      category: 'Gadgets',
      name: 'Smart Watch',
      price: '₹2,500'
    },
    {
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90',
      category: 'Accessories',
      name: 'Bluetooth Headset',
      price: '₹999'
    },
    {
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed',
      category: 'Laptop',
      name: 'Laptop Accessories',
      price: '₹1,200'
    }
  ];

  return (
    <div className="electronics-page">

      <div className="electronics-heading">
        <h1>Electronics & Gadgets</h1>
        <p>Find Affordable Laptops, Mobiles and Gadgets</p>
      </div>

      <div className="electronics-container">

        {products.map((item, index) => (
          <div className="electronics-card" key={index}>

            <img src={item.image} alt={item.name} />

            <div className="electronics-info">

              <span>{item.category}</span>

              <h2>{item.name}</h2>

              <h3>{item.price}</h3>

              <Link to="/contact" className="electronics-btn">
                View Details →
              </Link>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Electronics;

