const bcrypt = require('bcrypt');

const SPECIAL_CHARACTERS = /[!@#$%^&*()\-_=+?. ,]/;

function validatePassword(password) {
  if (typeof password !== 'string') {
    return { isValid: false, message: 'Password does not meet the security requirements.' };
  }

  if (password.length < 8) {
    return { isValid: false, message: 'Password does not meet the security requirements.' };
  }

  if (!/[A-Z]/.test(password)) {
    return { isValid: false, message: 'Password does not meet the security requirements.' };
  }

  if (!/[a-z]/.test(password)) {
    return { isValid: false, message: 'Password does not meet the security requirements.' };
  }

  if (!/[0-9]/.test(password)) {
    return { isValid: false, message: 'Password does not meet the security requirements.' };
  }

  if (!SPECIAL_CHARACTERS.test(password)) {
    return { isValid: false, message: 'Password does not meet the security requirements.' };
  }

  return { isValid: true, message: 'Password is valid.' };
}

async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

module.exports = {
  validatePassword,
  hashPassword,
  SPECIAL_CHARACTERS
};
