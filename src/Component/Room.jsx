
import React from 'react';
import { Link } from 'react-router-dom';

function Room() {

  const rooms = [
    {
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
      category: 'Single Room',
      name: 'Affordable Single Room',
      location: 'Jabalpur',
      price: '₹2,500 / Month'
    },
    {
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85',
      category: 'PG Room',
      name: 'Comfortable PG Room',
      location: 'Near College',
      price: '₹3,500 / Month'
    },
    {
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb',
      category: 'Shared Room',
      name: 'Student Sharing Room',
      location: 'Shastri Nagar',
      price: '₹2,000 / Month'
    },
    {
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688',
      category: 'Furnished Room',
      name: 'Fully Furnished Room',
      location: 'Jabalpur',
      price: '₹5,000 / Month'
    },
    {
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36',
      category: 'Study Room',
      name: 'Room with Study Space',
      location: 'Near College',
      price: '₹3,000 / Month'
    },
    {
      image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd',
      category: 'Private Room',
      name: 'Private Student Room',
      location: 'Jabalpur',
      price: '₹4,000 / Month'
    }
  ];

  return (
    <div className="room-page">

      <div className="room-heading">
        <h1>Find Your Room</h1>
        <p>Find Affordable Rooms & PGs Near Your College</p>
      </div>

      <div className="room-container">

        {rooms.map((room, index) => (
          <div className="room-card" key={index}>

            <img src={room.image} alt={room.name} />

            <div className="room-info">

              <span>{room.category}</span>

              <h2>{room.name}</h2>

              <p>📍 {room.location}</p>

              <h3>{room.price}</h3>

              <Link to="/contact" className="room-btn">
                View Details →
              </Link>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Room;

