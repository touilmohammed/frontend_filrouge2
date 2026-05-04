import React from 'react';
import ProductList from '../components/Products/ProductList';

const ProductsPage = () => {
  return (
    <div className="container">
      <h1>Tous nos produits</h1>
      <ProductList />
    </div>
  );
};

export default ProductsPage;
