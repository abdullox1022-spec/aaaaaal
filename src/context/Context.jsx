import React, { createContext, useState } from 'react';

// 1. Shu tarzda eksport qilingan bo'lishi shart
export const AppContext = createContext();

const ContextProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </AppContext.Provider>
  );
};

export default ContextProvider;