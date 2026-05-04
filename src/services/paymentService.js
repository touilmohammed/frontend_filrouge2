import api from './api';

export const paymentService = {
  // Paiement à la livraison
  payByCOD: async (orderId) => {
    const response = await api.post('/payment/cod', { orderId });
    return response.data;
  },

  // Paiement Stripe (retourne { url, sessionId })
  createStripeSession: async (orderId) => {
    const response = await api.post('/payment/stripe/session', { orderId });
    return response.data;
  },

  // Paiement PayPal (retourne { approvalUrl, paypalOrderId })
  createPayPalOrder: async (orderId) => {
    const response = await api.post('/payment/paypal/create', { orderId });
    return response.data;
  },

  // Capture PayPal (retourne le paiement)
  capturePayPalOrder: async (paypalOrderId) => {
    const response = await api.post(`/payment/paypal/capture/${paypalOrderId}`);
    return response.data;
  },
};
