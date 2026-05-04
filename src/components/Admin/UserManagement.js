import React, { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import { toast } from 'react-toastify';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const data = await adminService.getUsers();
      setUsers(data.users || data);
    } catch (err) {
      toast.error('Erreur lors du chargement des utilisateurs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleBlock = async (userId, isBlocked) => {
    try {
      if (isBlocked) {
        await adminService.unblockUser(userId);
        toast.success('Utilisateur débloqué');
      } else {
        await adminService.blockUser(userId);
        toast.success('Utilisateur bloqué');
      }
      fetchUsers();
    } catch (err) {
      toast.error('Erreur lors de la modification du statut');
    }
  };

  if (loading) return <p>Chargement des utilisateurs...</p>;

  return (
    <div className="management-section">
      <h2>Gestion des Utilisateurs</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Rôle</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <span className={`status-badge ${user.isBlocked ? 'error' : 'success'}`}>
                  {user.isBlocked ? 'Bloqué' : 'Actif'}
                </span>
              </td>
              <td>
                {user.role !== 'ADMIN' && (
                  <button 
                    onClick={() => handleToggleBlock(user.id, user.isBlocked)}
                    className={`btn ${user.isBlocked ? 'btn-success' : 'btn-danger'}`}
                  >
                    {user.isBlocked ? 'Débloquer' : 'Bloquer'}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;