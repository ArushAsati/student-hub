
import React from 'react';
import { Link } from 'react-router-dom';

function Clothing() {

  const clothes = [
    {
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
      category: 'T-Shirts',
      name: 'Casual Cotton T-Shirt',
      price: '₹399'
    },
    {
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d',
      category: 'Jeans',
      name: 'Stylish Denim Jeans',
      price: '₹899'
    },
    {
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c',
      category: 'Shirts',
      name: 'Casual Formal Shirt',
      price: '₹599'
    },
    {
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7',
      category: 'Hoodies',
      name: 'Winter Hoodie',
      price: '₹799'
    },
    {
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
      category: 'Shoes',
      name: 'Sports Shoes',
      price: '₹1,299'
    },
    {
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa',
      category: 'Accessories',
      name: 'Fashion Bag',
      price: '₹499'
    }
  ];

  return (
    <div className="clothing-page">

      <div className="clothing-heading">
        <h1>Clothing & Fashion</h1>
        <p>Discover Stylish and Affordable Fashion for Students</p>
      </div>

      <div className="clothing-container">

        {clothes.map((item, index) => (
          <div className="clothing-card" key={index}>

            <img src={item.image} alt={item.name} />

            <div className="clothing-info">

              <span>{item.category}</span>

              <h2>{item.name}</h2>

              <h3>{item.price}</h3>

              <Link to="/contact" className="clothing-btn">
                View Details →
              </Link>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Clothing;
