
import React from 'react';

function Products() {

  const products = [
    {
      id: 1,
      name: "Engineering Books",
      price: "₹299",
      category: "Books",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400"
    },
    {
      id: 2,
      name: "Laptop",
      price: "₹15,000",
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
    },
    {
      id: 3,
      name: "Study Table",
      price: "₹1,200",
      category: "Furniture",
      image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=400"
    },
    {
      id: 4,
      name: "Backpack",
      price: "₹499",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    },
    {
      id: 5,
      name: "Headphones",
      price: "₹799",
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
      id: 6,
      name: "Office Chair",
      price: "₹1,500",
      category: "Furniture",
      image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=400"
    }
  ];

  return (
    <div className="products-container">

      <div className="products-heading">
        <h1>Our Products</h1>
        <p>Find Everything You Need as a Student</p>
      </div>

      <div className="products-grid">

        {products.map((item) => (
          <div className="product-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div className="product-details">
              <span>{item.category}</span>

              <h2>{item.name}</h2>

              <h3>{item.price}</h3>

              <button>Buy Now</button>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Products;

