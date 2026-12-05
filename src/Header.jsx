import React, { useContext } from 'react';
import { AppContext } from './context/Context';

const Header = ({ setPage }) => {
  const { cart } = useContext(AppContext);

  return (
    <header className="header">
      <div className="logo" onClick={() => setPage('home')}>
        🍏 Apple Store
      </div>
      <nav className="nav-links">
        <button className="nav-btn" onClick={() => setPage('home')}>
          Bosh sahifa
        </button>
        <button className="nav-btn cart-btn" onClick={() => setPage('cart')}>
          Savatcha <span className="badge">{cart ? cart.length : 0}</span>
        </button>
      </nav>
    </header>
  );
};

export default Header;