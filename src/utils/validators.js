// Fonctions de validation

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePassword = (password) => {
  // Minimum 6 caractères
  return password.length >= 6;
};

export const validatePhone = (phone) => {
  const regex = /^[0-9\s-()+]+$/;
  return regex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

export const validatePostalCode = (code) => {
  const regex = /^[0-9]{5}$/;
  return regex.test(code);
};

export const validateRequired = (value) => {
  return value && value.trim().length > 0;
};

export const validateMinLength = (value, minLength) => {
  return value && value.length >= minLength;
};

export const validateMaxLength = (value, maxLength) => {
  return value && value.length <= maxLength;
};

export const getErrorMessage = (field, type) => {
  const messages = {
    email: 'Email invalide',
    password: 'Le mot de passe doit contenir au moins 6 caractères',
    phone: 'Téléphone invalide',
    postalCode: 'Code postal invalide (5 chiffres)',
    required: `${field} est requis`,
    minLength: `${field} doit contenir au moins {minLength} caractères`,
    maxLength: `${field} doit contenir au maximum {maxLength} caractères`,
  };

  return messages[type] || 'Validation invalide';
};
