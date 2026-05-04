import React from 'react';
import ProductList from '../components/Products/ProductList';

const HomePage = () => {
  return (
    <div className="container">
      <div className="hero-section">
        <h1>Bienvenue sur fil_rouge2</h1>
        <p>Découvrez notre sélection de produits uniques.</p>
      </div>
      <ProductList />
    </div>
  );
};

export default HomePage;
