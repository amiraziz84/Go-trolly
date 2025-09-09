import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './components/layout/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import Flash from './Pages/Flash'
import Arivals from './Pages/Arivals'
import Products from './Pages/Products'
import Selling from './Pages/Selling'
import Login from './Form/Login'
import Searchbar from './Form/Searchbar'
import Register from './Form/Register'
import Audiosection from './Pages2/Audiosection'
import Smartphone from './Pages2/Smartphone'


const App = () => {
  return (
    <BrowserRouter>
    <>
      <Navbar/>
      <Routes>
        <Route exact path="LOGIN" element={<Login/>} />
        <Route exact path="/" element={<Home />} />
        <Route exact path="/Flash" element={<Flash/>} />
        <Route exact path="/Arivals" element={<Arivals/>} />
        <Route exact path="Products" element={<Products/>} />
        <Route exact path="Selling" element={<Selling/>} />
        <Route exact path="Audiosection" element={<Audiosection/>} />
        <Route exact path="Smartphone" element={<Smartphone/>} />
      </Routes>
      <Footer/>
      
    




      {/* <Login/>
      <Searchbar/>
      <Register/>
       <Navbar/>
      <Home/>
      <Flash/>
      <Arivals/>
      <Products/>
      <Selling/>
      <Audiosection/>
      <Smartphone/>
      <Footer/>
      <Login/> */}
      
      
    </>
    
      </BrowserRouter>
  )
}

export default App
