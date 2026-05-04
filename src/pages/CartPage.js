import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/formatters';
import Loading from '../components/Common/Loading';
import Error from '../components/Common/Error';
import CartItem from '../components/Cart/CartItem';
import '../components/Cart/Cart.css';

const CartPage = () => {
  const { items, loading, error, getTotalItems, getTotalPrice, clearCart } =
    useCart();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  if (loading) return <Loading />;

  return (
    <div className="container cart-page">
      <div className="cart-header">
        <div>
          <h1>Panier</h1>
          <p>{totalItems} article(s)</p>
        </div>

        {items.length > 0 && (
          <button className="btn btn-secondary" onClick={clearCart}>
            Vider le panier
          </button>
        )}
      </div>

      {error && <Error message={error} />}

      {items.length === 0 ? (
        <div className="cart-empty">
          <h2>Votre panier est vide</h2>
          <p>Ajoutez des produits pour commencer.</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Voir les produits
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {items.map((item) => (
              <CartItem key={item.productId} item={item} />
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Résumé</h2>
            <div className="summary-line">
              <span>Sous-total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="summary-line">
              <span>Livraison</span>
              <span>—</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>

            <button className="btn btn-primary" disabled>
              Passer au paiement (Phase 6)
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};

export default CartPage;
