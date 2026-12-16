import React from 'react'
import { Routes, Route } from "react-router";
import Home from '../pages/Home'
import Shop from '../pages/Shop'
import About from '../pages/About'
import ProductDetail from '../components/ProductDetail';
import Cart from '../pages/Cart';

const AppRoute = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/product/:id' element={<ProductDetail />} />
      </Routes>
    </div>
  )
}

export default AppRoute