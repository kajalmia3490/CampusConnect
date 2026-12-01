const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isValidEmail = (email) => typeof email === 'string' && EMAIL_REGEX.test(email.trim());

const isValidPassword = (password) => typeof password === 'string' && password.length >= 6;

const isValidEnum = (value, allowed) => allowed.includes(value);

const isValidDate = (val) => {
  if (!val) return false;
  const d = new Date(val);
  return !Number.isNaN(d.getTime());
};

const isPositiveInt = (val) => {
  const n = Number(val);
  return Number.isInteger(n) && n > 0;
};

module.exports = {
  isValidEmail,
  isValidPassword,
  isValidEnum,
  isValidDate,
  isPositiveInt,
};
