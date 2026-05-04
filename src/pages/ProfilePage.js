import React, { useEffect, useState } from 'react';
import Loading from '../components/Common/Loading';
import Error from '../components/Common/Error';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/authService';
import { formatDateTime } from '../utils/formatters';

const ProfilePage = () => {
  const { user, updateUser, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const run = async () => {
      try {
        setError(null);
        const me = await authService.getProfile();
        updateUser(me);
      } catch (e) {
        setError(e.response?.data?.message || 'Impossible de charger le profil');
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [updateUser]);

  if (loading) return <Loading />;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ marginBottom: '1rem' }}>Profil</h1>

      {error && <Error message={error} onClose={() => setError(null)} />}

      <div
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-xl)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div style={{ display: 'grid', gap: '0.5rem' }}>
          <div>
            <strong>Email:</strong> {user?.email || '—'}
          </div>
          <div>
            <strong>Rôle:</strong> {user?.role || '—'}
          </div>
          <div>
            <strong>Créé le:</strong>{' '}
            {user?.createdAt ? formatDateTime(user.createdAt) : '—'}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={() => window.location.reload()}>
            Rafraîchir
          </button>
          <button className="btn btn-danger" onClick={logout}>
            Déconnexion
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
