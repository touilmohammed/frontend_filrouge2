import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { cartService } from '../services/cartService';
import { useAuth } from '../hooks/useAuth';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const items = useMemo(() => cart?.items ?? [], [cart]);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(null);
      setError(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await cartService.getCart();
      setCart(data);
    } catch (e) {
      if (e.response?.status !== 401) {
        setError(e.response?.data?.message || 'Impossible de charger le panier');
      }
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = async (productOrId, quantity = 1) => {
    if (!isAuthenticated) {
      throw new Error('AUTH_REQUIRED');
    }

    const productId =
      typeof productOrId === 'object' && productOrId !== null
        ? productOrId.id
        : productOrId;

    try {
      setError(null);
      const updatedCart = await cartService.addToCart(productId, quantity);
      setCart(updatedCart);
      return updatedCart;
    } catch (e) {
      setError(e.response?.data?.message || 'Impossible d\'ajouter au panier');
      return null;
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (!isAuthenticated) {
      throw new Error('AUTH_REQUIRED');
    }

    try {
      setError(null);
      const updatedCart = await cartService.updateCartItem(productId, quantity);
      setCart(updatedCart);
      return updatedCart;
    } catch (e) {
      setError(e.response?.data?.message || 'Impossible de mettre à jour la quantité');
      return null;
    }
  };

  const removeFromCart = async (productId) => {
    if (!isAuthenticated) {
      throw new Error('AUTH_REQUIRED');
    }

    try {
      setError(null);
      const updatedCart = await cartService.removeFromCart(productId);
      setCart(updatedCart);
      return updatedCart;
    } catch (e) {
      setError(e.response?.data?.message || 'Impossible de supprimer du panier');
      return null;
    }
  };

  const clearCart = async () => {
    if (!isAuthenticated) {
      throw new Error('AUTH_REQUIRED');
    }

    try {
      setError(null);
      await cartService.clearCart();
      await refreshCart();
    } catch (e) {
      setError(e.response?.data?.message || 'Impossible de vider le panier');
    }
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        items,
        loading,
        error,
        refreshCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
