import api from './api';

export const createReview = async (language, sourceCode, userPrompt) => {
  const response = await api.post('/review', { language, sourceCode, userPrompt });
  return response.data;
};

export const getReviewHistory = async (params = {}) => {
  const response = await api.get('/review/history', { params });
  return response.data;
};

export const getReviewById = async (id) => {
  const response = await api.get(`/review/${id}`);
  return response.data;
};

export const deleteReview = async (id) => {
  const response = await api.delete(`/review/${id}`);
  return response.data;
};
