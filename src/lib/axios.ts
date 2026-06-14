import axios from 'axios';
import { WEATHER_API_BASE_URL } from '@/constants';

const weatherApiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

const axiosInstance = axios.create({
  baseURL: WEATHER_API_BASE_URL,
  timeout: 10000,
  params: {
    key: weatherApiKey,
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      console.error('Invalid API Key. Please check NEXT_PUBLIC_WEATHER_API_KEY.');
    }
    if (error.response?.status === 400) {
      console.error('City not found or bad request.');
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
