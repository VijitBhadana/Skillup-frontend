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

export const coursesAPI = {
  getCourses: async (filters?: any) => {
    const response = await api.get('/courses', { params: filters });
    return response.data;
  },

  getCourse: async (id: string) => {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  },

  getUserStats: async () => {
    const response = await api.get('/users/stats');
    return response.data;
  },

  getRecentCourses: async () => {
    const response = await api.get('/users/recent-courses');
    return response.data;
  },

  getRecommendations: async () => {
    const response = await api.get('/ml/recommendations');
    return response.data;
  },

  purchaseCourse: async (courseId: string, paymentData: any) => {
    const response = await api.post('/payments/purchase', {
      courseId,
      ...paymentData
    });
    return response.data;
  },

  updateProgress: async (courseId: string, lessonId: string, progress: number) => {
    const response = await api.patch(`/courses/${courseId}/progress`, {
      lessonId,
      progress
    });
    return response.data;
  },

  submitDPP: async (courseId: string, lessonId: string, answers: any) => {
    const response = await api.post(`/courses/${courseId}/lessons/${lessonId}/dpp`, {
      answers
    });
    return response.data;
  }
};