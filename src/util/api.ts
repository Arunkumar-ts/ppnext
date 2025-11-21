import axios from 'axios';
import setupAxiosInterceptors from './axios';

const api = axios.create({
     baseURL: process.env.NEXT_PUBLIC_API_URL || "http://192.168.0.55:9448/api/v1",
     timeout: 10000,
     headers: {
          'Content-Type': 'application/json',
     },
});

setupAxiosInterceptors(api);

export default api;
