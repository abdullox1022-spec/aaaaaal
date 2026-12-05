import React, { useContext } from 'react';
import { AppContext } from './context/Context';

const Cart = () => {
  const { cart, removeFromCart } = useContext(AppContext);

  return (
    <div className="cart-container">
      <h1 className="page-title">Sizning Savatchangiz</h1>
      
      {!cart || cart.length === 0 ? (
        <p className="empty-msg">Savatchangiz hozircha bo'sh.</p>
      ) : (
        <div className="cart-list">
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <div>
                <h3>{item.name}</h3>
                <p className="cart-price">{item.price}$</p>
              </div>
              {removeFromCart && (
                <button 
                  className="remove-btn" 
                  onClick={() => removeFromCart(item.id)}
                >
                  O'chirish
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;