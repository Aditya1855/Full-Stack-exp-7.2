import React from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>Redux Shopping Cart</h1>
      </header>
      <div className="container">
        <ProductList />
        <Cart />
      </div>
    </div>
  );
}

export default App;