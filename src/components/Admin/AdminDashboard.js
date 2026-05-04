import React, { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import './Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminService.getStats();
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Erreur de chargement des statistiques');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="admin-dashboard">
      <h1>Panel d'Administration</h1>
      
      <nav className="admin-nav">
        <NavLink to="/admin" end className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>Vue d'ensemble</NavLink>
        <NavLink to="/admin/users" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>Utilisateurs</NavLink>
        <NavLink to="/admin/products" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>Produits</NavLink>
        <NavLink to="/admin/orders" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>Commandes</NavLink>
      </nav>

      {loading && <p>Chargement des statistiques...</p>}
      {error && <div className="error-message">{error}</div>}

      {!loading && !error && stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Utilisateurs</h3>
            <div className="stat-value">{stats.usersCount || 0}</div>
          </div>
          <div className="stat-card">
            <h3>Produits</h3>
            <div className="stat-value">{stats.productsCount || 0}</div>
          </div>
          <div className="stat-card">
            <h3>Commandes</h3>
            <div className="stat-value">{stats.ordersCount || 0}</div>
          </div>
          <div className="stat-card">
            <h3>Revenu Total</h3>
            <div className="stat-value">{stats.revenueTotal ? `${(stats.revenueTotal).toFixed(2)} €` : '0.00 €'}</div>
          </div>
        </div>
      )}

      {/* Point de rendu pour les sous-routes (Users, Products, Orders) */}
      <Outlet />
    </div>
  );
};

export default AdminDashboard;
