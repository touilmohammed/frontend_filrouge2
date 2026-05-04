import axios from 'axios';
import { toast } from 'react-toastify';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Créer une instance axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token aux requêtes
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Ne pas afficher de toast pour les routes d'auth 401 si ce n'est pas une action directe
    if (error.response?.status === 401) {
      // Déconnexion propre
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      
      // On notifie seulement si ce n'est pas une simple vérification de profil
      if (!error.config.url.includes('/auth/me')) {
        toast.error('Session expirée. Veuillez vous reconnecter.');
      }
    } else if (error.response?.status >= 500) {
      toast.error('Erreur serveur. Veuillez réessayer plus tard.');
    } else if (error.code === 'ERR_NETWORK') {
      toast.error('Erreur réseau. Vérifiez votre connexion.');
    }
    
    return Promise.reject(error);
  }
);

export default api;
