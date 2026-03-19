import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Register a new user (Admin or Customer).
 * @param {Object} data - { email, password, role }
 */
export async function signUp(data) {
  const res = await api.post('/auth/signup', data);
  return res.data;
}

/**
 * Sign in with email and password.
 * @param {Object} data - { email, password }
 */
export async function signIn(data) {
  const res = await api.post('/auth/signin', data);
  return res.data;
}

