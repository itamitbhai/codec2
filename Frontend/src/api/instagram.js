import axios from 'axios';

export const login = (email, password) => {
  return axios.post('/api/auth/login', { email, password }); // Hits your backend
};

export const uploadToInstagram = (imageData) => {
  return axios.post('/api/instagram/upload', imageData);
};
