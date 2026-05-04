import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import OrdersList from '../components/Orders/OrdersList';
import OrderDetail from '../components/Orders/OrderDetail';

const OrdersPage = () => {
  return (
    <div className="container">
      <Routes>
        <Route index element={<OrdersList />} />
        <Route path=":id" element={<OrderDetail />} />
        <Route path="*" element={<Navigate to="/orders" replace />} />
      </Routes>
    </div>
  );
};

export default OrdersPage;
