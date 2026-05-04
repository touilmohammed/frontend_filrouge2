import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Loading from '../Common/Loading';
import Error from '../Common/Error';
import { orderService } from '../../services/orderService';
import { formatDateTime, formatPrice } from '../../utils/formatters';
import './Orders.css';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const run = async () => {
      try {
        setError(null);
        const data = await orderService.getOrderById(id);
        setOrder(data);
      } catch (e) {
        setError(e.response?.data?.message || 'Impossible de charger la commande');
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [id]);

  const handleCancel = async () => {
    if (!order) return;

    try {
      setBusy(true);
      const updated = await orderService.cancelOrder(order.id);
      setOrder(updated);
    } catch (e) {
      setError(e.response?.data?.message || 'Impossible d\'annuler la commande');
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="order-detail">
      <button className="btn btn-secondary btn-sm" onClick={() => navigate('/orders')}>
        ← Retour
      </button>

      {error && <Error message={error} />}

      {!order ? null : (
        <div className="order-detail-card">
          <div className="order-detail-header">
            <div>
              <h1>Commande #{order.id}</h1>
              <p className="muted">{formatDateTime(order.createdAt)}</p>
            </div>
            <div className={`order-status status-${order.status}`}>{order.status}</div>
          </div>

          <div className="order-detail-section">
            <h2>Articles</h2>
            <div className="order-items">
              {(order.items || []).map((item) => (
                <div key={item.id} className="order-item">
                  <div className="order-item-left">
                    <div className="order-item-name">{item.product?.name}</div>
                    <div className="order-item-meta">
                      {item.quantity} × {formatPrice(item.unitPrice)}
                    </div>
                  </div>
                  <div className="order-item-subtotal">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="order-total-row">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>

          <div className="order-detail-section">
            <h2>Livraison</h2>
            <p>{order.shippingAddress || '—'}</p>
          </div>

          <div className="order-detail-actions">
            <button
              className="btn btn-danger"
              onClick={handleCancel}
              disabled={busy || !['created', 'validated'].includes(order.status)}
              title={
                ['created', 'validated'].includes(order.status)
                  ? 'Annuler la commande'
                  : 'Commande non annulable à ce stade'
              }
            >
              {busy ? 'Annulation...' : 'Annuler la commande'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetail;
