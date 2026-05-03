import React from 'react';
import './product.css';
import { useCart } from '../contex/Cartcontex';  
import { useNavigate } from 'react-router-dom'; 

const Productcard = ({ product }) => {
  const { addToCart } = useCart(); 
  const navigate = useNavigate();  

  const handleAddToCart = () => {
    addToCart(product);          
    navigate('/cart');          
  };

  return (
    <div className="product-card">
      <img src={`data:image/jpeg;base64,${product.image}`} alt={product.title} />
      <h3>{product.title}</h3>
      <p>{product.price}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
};

export default Productcard;




