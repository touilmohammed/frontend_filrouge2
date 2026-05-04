import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { useDarkMode } from '../../hooks/useDarkMode';
import '../styles/layout.css';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { getTotalItems } = useCart();
  const { isDarkMode, toggleTheme } = useDarkMode();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <span className="logo-text">🛍️ fil_rouge2</span>
        </Link>

        {/* Navigation Desktop */}
        <nav className="nav-desktop">
          <Link to="/" className="nav-link">
            Accueil
          </Link>
          <Link to="/products" className="nav-link">
            Produits
          </Link>
          {isAuthenticated && user?.role === 'ADMIN' && (
            <Link to="/admin" className="nav-link admin">
              Admin
            </Link>
          )}
        </nav>

        {/* Actions */}
        <div className="header-actions">
          {/* Bouton Thème */}
          <button className="theme-toggle" onClick={toggleTheme} title="Changer de thème">
            {isDarkMode ? '☀️' : '🌙'}
          </button>

          {/* Panier */}
          {isAuthenticated && (
            <Link to="/cart" className="action-link cart-link">
              🛒
              {getTotalItems() > 0 && (
                <span className="cart-badge">{getTotalItems()}</span>
              )}
            </Link>
          )}

          {/* Menu Mobile */}
          <button
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>

          {/* Profil / Auth */}
          {isAuthenticated ? (
            <div className="user-menu" onMouseLeave={() => setIsProfileOpen(false)}>
              <span className="user-name" onClick={() => setIsProfileOpen(!isProfileOpen)} style={{ cursor: 'pointer' }}>
                {user?.email} ▾
              </span>
              <div className={`menu-dropdown ${isProfileOpen ? 'active' : ''}`}>
                <Link to="/profile" className="dropdown-link" onClick={() => setIsProfileOpen(false)}>
                  Profil
                </Link>
                <Link to="/orders" className="dropdown-link" onClick={() => setIsProfileOpen(false)}>
                  Mes Commandes
                </Link>
                <button className="dropdown-link logout" onClick={handleLogout}>
                  Déconnexion
                </button>
              </div>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-secondary btn-sm">
                Connexion
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Inscription
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
