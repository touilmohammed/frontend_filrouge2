import api from './api';

export const cartService = {
  // Récupérer le panier
  getCart: async () => {
    const response = await api.get('/cart');
    return response.data;
  },

  // Ajouter au panier
  addToCart: async (productId, quantity = 1) => {
    const response = await api.post('/cart/items', { productId, quantity });
    return response.data;
  },

  // Mettre à jour la quantité (par productId)
  updateCartItem: async (productId, quantity) => {
    const response = await api.patch(`/cart/items/${productId}`, { quantity });
    return response.data;
  },

  // Retirer du panier (par productId)
  removeFromCart: async (productId) => {
    const response = await api.delete(`/cart/items/${productId}`);
    return response.data;
  },

  // Vider le panier
  clearCart: async () => {
    const response = await api.delete('/cart');
    return response.data;
  },
};
