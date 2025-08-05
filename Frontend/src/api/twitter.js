import axios from 'axios';

export const getTwitterAnalytics = () => {
  return axios.get('/api/twitter/analytics'); // Calls your backend
};

export const postTweet = (content) => {
  return axios.post('/api/twitter/post', { content });
};