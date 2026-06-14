import axios from 'axios';

/**
 * Axios instance that calls our own Next.js API routes (/api/weather/*).
 * The real WeatherAPI key lives only on the server — never exposed to the browser.
 */
const axiosInstance = axios.create({
  baseURL: '/api/weather',
  timeout: 12000,
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      console.error('Weather API auth error. Check WEATHER_API_KEY on the server.');
    }
    if (error.response?.status === 400) {
      console.error('City not found or bad request.');
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
