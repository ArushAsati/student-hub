
import React from 'react'
import Nav from './Component/Nav'
import Main from './Component/Main'
import Footer from './Component/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './Component/Home'
import About from './Component/About'
import Products from './Component/Products'
import CATEGORIES from './Component/CATEGORIES'
import Contact from './Component/Contact'
import Login from './Component/Login'
import Book from './Component/Book'
import Room from './Component/Room'
import Tiffin from './Component/Tiffin'
import Furniture from './Component/Furniture'
import Electronics from './Component/Electronics'
import Clothing from './Component/Clothing'
import BookDetails from './Component/BookDetails'
import Signup from './Component/Signup'
import Sell from './Component/Sell'

function App() {
  return (
    <div>
      <Nav />
      

      <Routes>
        <Route
          path="/"  element={ <><Main /> <Home/>
            </>
          }
        />

        <Route path="About" element={<About/>} />
        <Route path="products" element={<Products/>} />
        <Route path="categories" element={<CATEGORIES/>} />
        <Route path="contact" element={<Contact/>} />
        <Route path="login" element={<Login/>} />
        <Route  path="Book" element={<Book/>}/>
        <Route  path="room" element={<Room/>}/>
        <Route  path="Tiffin" element={<Tiffin/>}/>
        <Route  path="Clothing" element={<Clothing/>}/>
        <Route  path="Furniture" element={<Furniture/>}/>
        <Route  path="Electronics" element={<Electronics/>}/>
        <Route  path="BookDetails" element={<BookDetails/>}/>
        <Route  path="Signup" element={<Signup/>}/>
        <Route  path="sell" element={<Sell/>}/>
      </Routes>

      

      <Footer />
    </div>
  )
}

export default App

