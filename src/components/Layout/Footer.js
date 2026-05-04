import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/layout.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>À propos</h3>
          <p>
            fil_rouge2 est une plateforme e-commerce moderne et simplifiée avec un
            design élégant en mode sombre.
          </p>
        </div>

        <div className="footer-section">
          <h3>Liens Rapides</h3>
          <ul>
            <li>
              <Link to="/">Accueil</Link>
            </li>
            <li>
              <Link to="/products">Produits</Link>
            </li>
            <li>
              <a href="#">À propos</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li>
              <a href="#">Conditions d'utilisation</a>
            </li>
            <li>
              <a href="#">Politique de confidentialité</a>
            </li>
            <li>
              <a href="#">Livraison</a>
            </li>
            <li>
              <a href="#">Retours</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: contact@fil_rouge2.com</p>
          <p>Tél: +33 (0) 1 23 45 67 89</p>
          <div className="social-links">
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} fil_rouge2. Tous les droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;
