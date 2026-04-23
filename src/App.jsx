import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import "./App.css";
import Hot from "./pages/Hot";
import Contact from "./pages/Contact";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { UserAuthContextProvider } from "./context/UserAuthContext";
import ShoppingCart from "./pages/ShoppingCart";
import Services from "./pages/Services";
import Hero from "./pages/Hero";
import Store from "./pages/Store";

function App() {
  const [orders, setOrders] = useState([]);


  const addTOCart = (car) => {
    const numericPrice = parseInt(car.price.replace(/,/g, ''));
    const newItem = {
      name: car.model,
      price: numericPrice,
      img: car.img 
    };
    setOrders([...orders, newItem]);
  };
  return (
    <UserAuthContextProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />         
        <Route path="/menu" element={<Menu addTOCart={addTOCart} />} />
        <Route path="/hot" element={<Hot addTOCart={addTOCart} />} />  
        <Route path="/contact" element={<Contact/>}/>   
        <Route path="/Home" element={<Home/>}/>     
        <Route path="/register" element={<Register/>}/> 
        <Route path="/service" element={<Services/>}/> 
        <Route path="/hero" element={<Hero/>}/> 
        <Route path="/store" element={<Store/>}/> 
       <Route path="/cart" element={<ShoppingCart orders={orders} setOrders={setOrders} />} />

        
      </Routes>
    </BrowserRouter>
    </UserAuthContextProvider>
  );
}

export default App;