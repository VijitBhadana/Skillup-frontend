import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const chatAPI = {
  sendMessage: async (message: string, context?: any) => {
    const response = await api.post('/chat/message', { 
      message, 
      context 
    });
    return response.data;
  },

  getChatHistory: async () => {
    const response = await api.get('/chat/history');
    return response.data;
  },

  summarizeLesson: async (lessonId: string) => {
    const response = await api.post('/chat/summarize', { lessonId });
    return response.data;
  },

  explainConcept: async (concept: string, courseContext?: string) => {
    const response = await api.post('/chat/explain', { 
      concept, 
      courseContext 
    });
    return response.data;
  },

  getRecommendations: async (userPreferences?: any) => {
    const response = await api.post('/chat/recommend', { userPreferences });
    return response.data;
  }
};