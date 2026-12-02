import React, { useState } from 'react';

function Sell() {

  const [image, setImage] = useState(null);

  const [product, setProduct] = useState({
    name: '',
    category: '',
    price: '',
    condition: '',
    type: 'Sell',
    description: '',
    phone: ''
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      ...product,
      image
    });

    alert('Product submitted successfully!');
  };

  return (

    <div className="sell-page">

      <div className="sell-heading">
        <h1>Sell or Exchange</h1>
        <p>Give your unused items a new home!</p>
      </div>

      <div className="sell-container">

        <form onSubmit={handleSubmit}>

          <h2>Product Information</h2>

          {/* Product Name */}

          <label>Product Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter product name"
            value={product.name}
            onChange={handleChange}
            required
          />

          {/* Category */}

          <label>Category</label>

          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Books">Books</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Notes">Study Notes</option>
            <option value="Clothing">Clothing</option>
            <option value="Other">Other</option>
          </select>

          {/* Image */}

          <label>Upload Product Image</label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            required
          />

          {image && (
            <div className="image-preview">
              <img src={image} alt="Product Preview" />
            </div>
          )}

          {/* Price */}

          <label>Price (₹)</label>

          <input
            type="number"
            name="price"
            placeholder="Enter your price"
            value={product.price}
            onChange={handleChange}
            min="0"
            required
          />

          {/* Condition */}

          <label>Product Condition</label>

          <select
            name="condition"
            value={product.condition}
            onChange={handleChange}
            required
          >
            <option value="">Select Condition</option>
            <option value="New">New</option>
            <option value="Like New">Like New</option>
            <option value="Good">Good</option>
            <option value="Used">Used</option>
          </select>

          {/* Sell or Exchange */}

          <label>Choose Option</label>

          <select
            name="type"
            value={product.type}
            onChange={handleChange}
          >
            <option value="Sell">Sell</option>
            <option value="Exchange">Exchange</option>
            <option value="Both">Sell or Exchange</option>
          </select>

          {/* Description */}

          <label>Product Description</label>

          <textarea
            name="description"
            placeholder="Describe your product..."
            value={product.description}
            onChange={handleChange}
            rows="5"
            required
          />

          {/* Phone */}

          <label>Contact Number</label>

          <input
            type="tel"
            name="phone"
            placeholder="Enter mobile number"
            value={product.phone}
            onChange={handleChange}
            required
          />

          <button type="submit" className="sell-submit">
            Post Your Product
          </button>

        </form>

      </div>

    </div>
  );
}

export default Sell;

