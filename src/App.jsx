import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login/Login';
import Home from './pages/home/home';
import CartPage from './components/CartPage';

import Signup from './pages/Signup/Signup';

const App = () => {
  return (
    <Router>
      <Routes>
         <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element = {<Signup/>}/>
        <Route path="/cart" element = {<CartPage/>}/>
      </Routes>
    </Router>
  );
};

export default App;

