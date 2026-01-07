import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { NavBar } from './components/NavBar';
import Product from './components/Product';
import CartSummary from './components/CartSummary'; 
import { ProductList } from './components/ProductList';

function App() {
  //Create a state
  const [cart, setCart] = useState([]);

  return (
    <div className="App">
      <NavBar cartCount={cart.length} />
      <ProductList setCart={setCart} cart={cart} />
      <CartSummary cart={cart} />
    </div>
  );
}

export default App;
