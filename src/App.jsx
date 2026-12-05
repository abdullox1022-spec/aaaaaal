import React, { useState } from 'react';
import Header from './Header';
import Home from './Home';
import Cart from './Cart';
import './App.css';

function App() {
  const [page, setPage] = useState('home'); // 'home' yoki 'cart'

  return (
    <div className="app">
      <Header setPage={setPage} />
      <main className="main-content">
        {page === 'home' ? <Home /> : <Cart />}
      </main>
    </div>
  );
}

export default App;