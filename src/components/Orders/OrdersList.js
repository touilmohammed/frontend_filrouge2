import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../Common/Loading';
import Error from '../Common/Error';
import { orderService } from '../../services/orderService';
import { formatDateTime, formatPrice } from '../../utils/formatters';
import './Orders.css';

const OrdersList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const run = async () => {
      try {
        setError(null);
        const data = await orderService.getOrders();
        setOrders(Array.isArray(data) ? data : []);
      } catch (e) {
        setError(e.response?.data?.message || 'Impossible de charger vos commandes');
      } finally {
        setLoading(false);
      }
    };

    run();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="orders">
      {error && <Error message={error} />}

      {orders.length === 0 ? (
        <div className="orders-empty">
          <h2>Aucune commande</h2>
          <p>Vous n'avez pas encore passé de commande.</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Découvrir les produits
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <Link key={order.id} to={`/orders/${order.id}`} className="order-card">
              <div className="order-card-top">
                <div>
                  <div className="order-id">Commande #{order.id}</div>
                  <div className="order-date">{formatDateTime(order.createdAt)}</div>
                </div>
                <div className={`order-status status-${order.status}`}>{order.status}</div>
              </div>

              <div className="order-card-bottom">
                <div className="order-items-count">
                  {order.items?.length || 0} article(s)
                </div>
                <div className="order-total">{formatPrice(order.total)}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersList;
