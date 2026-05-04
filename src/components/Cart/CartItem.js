import React, { useState } from 'react';
import { formatPrice } from '../../utils/formatters';
import { useCart } from '../../hooks/useCart';
import { toast } from 'react-toastify';
import './Cart.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const [busy, setBusy] = useState(false);

  const product = item.product;

  const handleUpdate = async (newQty) => {
    try {
      setBusy(true);
      await updateQuantity(product.id, newQty);
    } catch (error) {
      toast.error('Erreur lors de la mise à jour de la quantité');
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async () => {
    try {
      setBusy(true);
      await removeFromCart(product.id);
      toast.success('Rétiré du panier');
    } catch (error) {
      toast.error('Erreur lors du retrait');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} />
        ) : (
          <div className="image-placeholder" aria-label="Aucune image">
            —
          </div>
        )}
      </div>

      <div className="cart-item-info">
        <h3 className="cart-item-name">{product.name}</h3>
        <p className="cart-item-price">{formatPrice(product.price)}</p>
        <p className="cart-item-stock">Stock: {product.stock}</p>
      </div>

      <div className="cart-item-qty">
        <button
          className="qty-btn"
          onClick={() => handleUpdate(item.quantity - 1)}
          disabled={busy}
          aria-label="Diminuer"
        >
          -
        </button>
        <span className="qty-value">{item.quantity}</span>
        <button
          className="qty-btn"
          onClick={() => handleUpdate(item.quantity + 1)}
          disabled={busy || item.quantity >= product.stock}
          aria-label="Augmenter"
        >
          +
        </button>
      </div>

      <div className="cart-item-subtotal">
        {formatPrice(product.price * item.quantity)}
      </div>

      <div className="cart-item-actions">
        <button className="btn btn-danger btn-sm" onClick={handleRemove} disabled={busy}>
          Supprimer
        </button>
      </div>
    </div>
  );
};

export default CartItem;
