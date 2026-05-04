import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/formatters';
import './Products.css';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-image-container">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="product-image" />
        ) : (
          <div className="product-image-placeholder" aria-label="Aucune image">
            —
          </div>
        )}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category?.name || 'Non classé'}</p>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
      <div className="product-actions">
        <button className="btn btn-primary">Voir le produit</button>
      </div>
    </Link>
  );
};

export default ProductCard;
