import React, { useContext } from 'react';
import { AppContext } from './context/Context'; // Context nomini o'zingiznikiga moslang

const Home = () => {
  // Context'dan savatchaga qo'shish funksiyasini olamiz
  const { addToCart } = useContext(AppContext);

  const products = [
    { id: 1, name: "MacBook Air M3", price: 1100 },
    { id: 2, name: "iPhone 16 Pro Max", price: 1300 },
    { id: 3, name: "AirPods 4", price: 180 },
    { id: 4, name: "Apple Watch Series 10", price: 450 },
    { id: 5, name: "iPad Air M2", price: 650 }
  ];

  return (
    <div className="home-container">
      <h1 className="page-title">Apple Mahsulotlari</h1>
      <div className="products-grid">
        {products.map((item) => (
          <div key={item.id} className="card">
            <div className="card-badge">Yangi</div>
            <h2>{item.name}</h2>
            <p className="price">{item.price}$</p>
            <button 
              className="add-btn" 
              onClick={() => addToCart(item)}
            >
              Savatchaga qo'shish
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;