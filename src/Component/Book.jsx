import React from 'react'
import { Link } from 'react-router-dom'

function Book() {

  const books = [
    {
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f',
      category: 'Books',
      name: 'Engineering Books',
      price: '₹299',
      path: '/BookDetails'
    },
    {
      image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765',
      category: 'Books',
      name: 'Computer Science',
      price: '₹399',
      path: '/BookDetails'
    },
    {
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794',
      category: 'Books',
      name: 'Programming Books',
      price: '₹499',
      path: '/BookDetails'
    },
    {
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6',
      category: 'Study Material',
      name: 'Study Notes',
      price: '₹199',
      path: '/BookDetails'
    },
    {
      image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc',
      category: 'Books',
      name: 'Exam Preparation',
      price: '₹249',
      path: '/BookDetails'
    },
    {
      image: 'https://images.unsplash.com/photo-1513001900722-370f803f498d',
      category: 'Books',
      name: 'College Textbooks',
      price: '₹350',
      path: '/BookDetails'
    }
  ]

  return (
    <div className="book-page">

      <div className="book-heading">
        <h1>Our Books</h1>
        <p>Find Everything You Need as a Student</p>
      </div>

      <div className="book-container">

        {books.map((book, index) => (
          <div className="book-card" key={index}>

            <img src={book.image} alt={book.name} />

            <div className="book-info">
              <span>{book.category}</span>
              <h2>{book.name}</h2>
              <h3>{book.price}</h3>

              <Link to={book.path} className="book-btn">
                Buy Now
              </Link>

            </div>
          </div>
        ))}

      </div>
    </div>
  )
}

export default Book
