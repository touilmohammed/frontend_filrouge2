// Constantes de l'application

export const PAYMENT_METHODS = {
  COD: 'COD', // Cash on Delivery
  STRIPE: 'STRIPE',
  PAYPAL: 'PAYPAL',
};

export const ORDER_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
};

export const PAYMENT_STATUS = {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  CANCELLED: 'CANCELLED',
};

export const USER_ROLES = {
  USER: 'USER',
  ADMIN: 'ADMIN',
};

export const THEME_OPTIONS = {
  DARK: 'dark',
  LIGHT: 'light',
};

// Messages de notification
export const NOTIFICATIONS = {
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR',
  WARNING: 'WARNING',
  INFO: 'INFO',
};
