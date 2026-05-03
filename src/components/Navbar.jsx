import React from 'react';
import './navbar.css';
import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>Shoopify</h2>
      <ul>
        <a href="#">Home</a>
        <a href="#">Shop</a>
        <li><Link to= "/card">Card</Link></li>

        <li><Link to = "/login">Login</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;