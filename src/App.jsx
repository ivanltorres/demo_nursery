import React, { useState } from 'react';
import './App.css';
import ProductList from './components/ProductList/ProductList';
import AboutUs from './components/AboutUs/AboutUs';

function App() {
  const [showProducts, setShowProducts] = useState(false);

  const handleGetStartedClick = () => {
    setShowProducts(true);
  };

  const handleHomeClick = () => {
    setShowProducts(false);
  };

  if (showProducts) {
    return <ProductList onHomeClick={handleHomeClick} />;
  }

  return (
    <div className="landing-page">
      <div className="background-image"></div>
      <div className="content">
        <div className="landing-content">
          <h1>Paradise Nursery</h1>
          <div className="divider"></div>
          <p>
            Donde encontrarás las plantas de interior perfectas para dar vida y frescura a
            cualquier espacio de tu hogar u oficina.
          </p>
          <button className="get-started-button" onClick={handleGetStartedClick}>
            Empezar
          </button>
        </div>
      </div>
      <AboutUs />
    </div>
  );
}

export default App;
