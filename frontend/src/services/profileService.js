import api from './api';

export const getProfileStats = async () => {
  const response = await api.get('/profile');
  return response.data;
};

export const updateProfile = async (data) => {
  const response = await api.put('/profile/update', data);
  return response.data;
};

export const updateSettings = async (data) => {
  const response = await api.put('/profile/settings', data);
  return response.data;
};

export const clearReviewHistory = async () => {
  const response = await api.delete('/profile/clear-history');
  return response.data;
};

export const exportReviews = async () => {
  const response = await api.get('/profile/export');
  return response.data;
};

export const deleteAccount = async () => {
  const response = await api.delete('/profile/delete-account');
  return response.data;
};
