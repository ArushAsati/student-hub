
import React from 'react';
import { Link } from 'react-router-dom';

function Tiffin() {

  const tiffins = [
    {
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
      category: 'Healthy Food',
      name: 'Healthy Veg Thali',
      price: '₹80 / Meal'
    },
    {
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554',
      category: 'Lunch',
      name: 'Special Lunch Thali',
      price: '₹100 / Meal'
    },
    {
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd',
      category: 'Breakfast',
      name: 'Healthy Breakfast',
      price: '₹50 / Meal'
    },
    {
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554',
      category: 'Dinner',
      name: 'Homemade Dinner',
      price: '₹90 / Meal'
    },
    {
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999',
      category: 'Diet Food',
      name: 'Healthy Diet Meal',
      price: '₹120 / Meal'
    },
    {
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554',
      category: 'Monthly Plan',
      name: 'Monthly Tiffin Service',
      price: '₹2,500 / Month'
    }
  ];

  return (
    <div className="tiffin-page">

      <div className="tiffin-heading">
        <h1>Student Tiffin Services</h1>
        <p>Healthy, Homemade & Affordable Food for Students</p>
      </div>

      <div className="tiffin-container">

        {tiffins.map((item, index) => (
          <div className="tiffin-card" key={index}>

            <img src={item.image} alt={item.name} />

            <div className="tiffin-info">

              <span>{item.category}</span>

              <h2>{item.name}</h2>

              <h3>{item.price}</h3>

              <Link to="/contact" className="tiffin-btn">
                Order Now →
              </Link>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Tiffin;


