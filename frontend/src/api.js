import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'https://uniguide-1.onrender.com/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwt');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const login = async (email, password) => {
  const res = await api.post('/login', { email, password });
  return res.data;
};

export const signup = async (userData) => {
  const res = await api.post('/signup', userData);
  return res.data;
};

export const getAnnouncements = async () => {
  const res = await api.get('/announcements');
  return res.data;
};

export const addAnnouncement = async (content, token) => {
  const res = await api.post('/announcements', { content }, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getNews = async () => {
  const res = await api.get('/news?limit=6');
  return res.data;
};

export const getLectureNotes = async () => {
  const res = await api.get('/pdfs?limit=10');
  return res.data;
};

export const getPastQuestions = async () => {
  const res = await api.get('/past-questions?limit=10');
  return res.data;
};

export const getUserInfo = async (email) => {
  const res = await api.get('/utme/user_info', { params: { email } });
  return res.data;
};

// Profile APIs
export const getProfile = async () => {
  const res = await api.get('/profile');
  return res.data;
};

export const uploadProfileImage = async (formData) => {
  const res = await api.put('/profile/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

export const updateProfile = async (data) => {
  const res = await api.put('/profile', data);
  return res.data;
};

export const uploadDocument = async (formData) => {
  const res = await api.post('/pdfs', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

export default api;
