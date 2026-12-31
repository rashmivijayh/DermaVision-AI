import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  withCredentials: true
});

// Request interceptor for auth token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Response interceptor
API.interceptors.response.use(
  (response) => {
    if (response.data?.success === false) {
      return Promise.reject(response.data.message || 'Request failed');
    }
    return response.data;
  },
  (error) => {
    if (error.response) {
      const noRedirectEndpoints = [
        '/auth/login',
        '/auth/register',
        '/auth/user'
      ];
      
      const shouldRedirect = !noRedirectEndpoints.some(endpoint => 
        error.config.url.includes(endpoint)
      );

      if (error.response.status === 401 && shouldRedirect) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
      
      return Promise.reject(error.response.data?.message || 
                          error.response.data?.error || 
                          'An error occurred');
    }
    return Promise.reject(error);
  }
);

// Auth Endpoints
export const registerUser = (userData) => API.post('/auth/register', userData);
export const loginUser = (credentials) => API.post('/auth/login', credentials);
export const getUserProfile = () => API.get('/auth/user');

// Prediction Endpoints
export const predictSkinDisease = (formData) => API.post('/quickcheck/predict', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
  timeout: 30000
});

export const savePredictionResult = (predictionData) => API.post('/predict/save-result', predictionData, {
  timeout: 10000
});

export const uploadImageFile = (formData, onUploadProgress) => API.post('/predict/upload-image', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
  onUploadProgress: progressEvent => {
    if (onUploadProgress) {
      const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
      onUploadProgress(percentCompleted);
    }
  },
  timeout: 30000
});

export const analyzeSkinCondition = async (imageFile, symptoms) => {
  try {
    const uploadResponse = await uploadImageFile(imageFile);
    const predictionData = {
      imageInfo: uploadResponse.data.imageInfo,
      symptoms,
      timestamp: new Date().toISOString()
    };
    return await savePredictionResult(predictionData);
  } catch (error) {
    console.error('Analysis failed:', error);
    throw error;
  }
};

// History Endpoints
export const getHistory = (limit = 10) => API.get(`/history?limit=${limit}`);
export const getHistoryEntry = (id) => API.get(`/history/${id}`);
export const deleteHistoryEntry = (id) => API.delete(`/history/${id}`);

// Passport Endpoints
export const getPassportHistory = (limit = 50) => API.get(`/history?limit=${limit}`);

// User Endpoints
export const updateProfile = (profileData) => API.put('/profile', profileData);

// Symptoms Endpoints
export const getSymptomQuestions = (disease) => 
  API.get(`/symptoms/questions?disease=${encodeURIComponent(disease)}`, {
    timeout: 5000
  });

export const submitSymptoms = (data) => 
  API.post('/symptoms/submit', data, {
    timeout: 8000
  });

export const getClinics = async (location, radius = 10) => {
  return await API.get(
    `/clinics?location=${encodeURIComponent(location)}&radius=${radius}`
  );
};

export const searchClinicsAPI = async (query) => {
  return await API.get(`/clinics/search?q=${encodeURIComponent(query)}`);
};

export const getClinicDetails = async (id) => {
  return await API.get(`/clinics/${id}`);
};

export const bookAppointment = async (bookingData) => {
  return await API.post('/appointments', bookingData);
};

// Symptom Analysis Endpoint
export const analyzeSymptoms = (symptoms) => 
  API.post('/predict/analyze-symptoms', { symptoms }, {
    timeout: 6000
  });

// Appointment Endpoints
export const getAppointments = () => API.get('/appointments');
export const cancelAppointment = (id) => API.delete(`/appointments/${id}`);

// Notification Endpoints
export const getNotifications = () => API.get('/notifications');
export const markNotificationAsRead = (id) => API.put(`/notifications/${id}/read`);
export const markAllNotificationsAsRead = () => API.put('/notifications/read-all');
export const deleteNotification = (id) => API.delete(`/notifications/${id}`);

// AI Chat Assistant Endpoints (Free & Local)
export const sendChatMessage = (message, history = []) =>
  API.post('/chat/message', { message, history });

export const getChatAssistantInfo = () => API.get('/chat/info');

export default API;
