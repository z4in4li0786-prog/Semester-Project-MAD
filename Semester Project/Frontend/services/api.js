import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Yahan apne laptop ka IP address daalein (localhost nahi chalega mobile par)
// Aapka IP terminal mein exp:// ke baad jo number hai (jaise 192.168.43.216)
const BASE_URL = 'https://emcapk-backend-34be2.containers.snapdeploy.app/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Token automatically add karne ka system (Security ke liye)
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('role');
    }
    return Promise.reject(error);
  }
);

export default api;