// frontend/src/api/auth.js
import axios from 'axios';

export const login = (email, password) => {
  return axios.post('/api/auth/login', { email, password }); // Hits your backend
};