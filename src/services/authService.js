import api from './api';

export const authService = {
  // Inscription
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  // Connexion
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  // Profil de l'utilisateur connecté
  getProfile: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  // Déconnexion (optionnel côté serveur)
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  },
};
