import api from './api';

export const productService = {
  // Récupérer tous les produits
  getProducts: async (params = {}) => {
    const response = await api.get('/products', { params });
    return response.data;
  },

  // Récupérer les détails d'un produit
  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Récupérer toutes les catégories
  getCategories: async () => {
    const response = await api.get('/categories');
    return response.data;
  },

  // Récupérer les produits par catégorie
  getProductsByCategory: async (categoryId, params = {}) => {
    const response = await api.get(`/categories/${categoryId}/products`, { params });
    return response.data;
  },
};
