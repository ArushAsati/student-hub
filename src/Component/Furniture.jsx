
import React from 'react';
import { Link } from 'react-router-dom';

function Furniture() {

  const furniture = [
    {
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85',
      category: 'Study Table',
      name: 'Wooden Study Table',
      price: '₹2,500'
    },
    {
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657',
      category: 'Chair',
      name: 'Comfortable Study Chair',
      price: '₹1,200'
    },
    {
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc',
      category: 'Sofa',
      name: 'Modern Sofa',
      price: '₹4,500'
    },
    {
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85',
      category: 'Bed',
      name: 'Single Student Bed',
      price: '₹5,000'
    },
    {
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2',
      category: 'Cupboard',
      name: 'Storage Cupboard',
      price: '₹3,000'
    },
    {
      image: 'https://images.unsplash.com/photo-1499933374294-4584851497cc',
      category: 'Study Desk',
      name: 'Office Study Desk',
      price: '₹2,000'
    }
  ];

  return (
    <div className="furniture-page">

      <div className="furniture-heading">
        <h1>Furniture Collection</h1>
        <p>Find Affordable Furniture for Your Student Room</p>
      </div>

      <div className="furniture-container">

        {furniture.map((item, index) => (
          <div className="furniture-card" key={index}>

            <img src={item.image} alt={item.name} />

            <div className="furniture-info">

              <span>{item.category}</span>

              <h2>{item.name}</h2>

              <h3>{item.price}</h3>

              <Link to="/contact" className="furniture-btn">
                View Details →
              </Link>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Furniture;

