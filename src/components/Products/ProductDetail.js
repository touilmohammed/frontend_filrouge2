import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productService } from '../../services/productService';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatters';
import Loading from '../Common/Loading';
import Error from '../Common/Error';
import './Products.css';

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Produit non trouvé.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;

    const maxQty = product.stock ?? 0;
    const clampedQty = Math.min(Math.max(1, quantity), maxQty || 1);

    try {
      setAdding(true);
      const updated = await addToCart(product.id, clampedQty);
      if (updated) navigate('/cart');
    } catch (e) {
      if (e?.message === 'AUTH_REQUIRED') {
        navigate('/login');
        return;
      }
      setError(e?.response?.data?.message || "Impossible d'ajouter au panier");
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;
  if (!product) return <p>Produit non disponible.</p>;

  return (
    <div className="product-detail-container">
      <div className="product-detail-card">
        <div className="product-detail-image-container">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="product-detail-image"
            />
          ) : (
            <div
              className="product-detail-image-placeholder"
              aria-label="Aucune image"
            >
              —
            </div>
          )}
        </div>
        <div className="product-detail-info">
          <h1 className="product-detail-name">{product.name}</h1>
          <p className="product-detail-category">
            {product.category?.name || 'Non classé'}
          </p>
          <p className="product-detail-description">{product.description}</p>
          <p className="product-detail-price">{formatPrice(product.price)}</p>

          <div className="product-detail-actions">
            <div className="quantity-selector">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="quantity-btn"
                disabled={adding || (product.stock ?? 0) <= 0}
                aria-label="Diminuer"
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => {
                  const value = parseInt(e.target.value, 10);
                  const max = product.stock ?? 1;
                  setQuantity(Math.min(Math.max(1, value || 1), max));
                }}
                className="quantity-input"
                min="1"
                max={product.stock ?? 1}
                disabled={adding || (product.stock ?? 0) <= 0}
                aria-label="Quantité"
              />
              <button
                onClick={() => setQuantity(Math.min((product.stock ?? 1), quantity + 1))}
                className="quantity-btn"
                disabled={
                  adding || (product.stock ?? 0) <= 0 || quantity >= (product.stock ?? 1)
                }
                aria-label="Augmenter"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className="btn btn-primary btn-lg"
              disabled={adding || (product.stock ?? 0) <= 0}
            >
              {adding ? 'Ajout...' : 'Ajouter au panier'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
