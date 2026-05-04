import React, { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import { toast } from 'react-toastify';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const data = await adminService.getOrders();
      setOrders(data.orders || data);
    } catch (err) {
      toast.error('Erreur lors du chargement des commandes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await adminService.updateOrderStatus(orderId, newStatus);
      toast.success('Statut de la commande mis à jour');
      fetchOrders();
    } catch (err) {
      toast.error('Impossible de modifier le statut');
    }
  };

  if (loading) return <p>Chargement des commandes...</p>;

  return (
    <div className="management-section">
      <h2>Gestion des Commandes</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID Cmd</th>
            <th>Client</th>
            <th>Date</th>
            <th>Total</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.userId}</td>
              <td>{new Date(o.createdAt).toLocaleDateString()}</td>
              <td>{o.totalAmount} €</td>
              <td>
                <select 
                  value={o.status} 
                  onChange={(e) => handleStatusChange(o.id, e.target.value)}
                  style={{
                    backgroundColor: 'var(--bg-tertiary)',
                    color: 'var(--text-primary)',
                    padding: '0.25rem',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <option value="PENDING">En attente</option>
                  <option value="PROCESSING">En traitement</option>
                  <option value="SHIPPED">Expédiée</option>
                  <option value="DELIVERED">Livrée</option>
                  <option value="CANCELLED">Annulée</option>
                </select>
              </td>
              <td>
                <button className="btn btn-sm">Détails</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderManagement;