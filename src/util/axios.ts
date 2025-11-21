import { useAuthStore } from "@/store/authStore";
import { AxiosInstance, InternalAxiosRequestConfig } from "axios";

export const setupAxiosInterceptors = (axiosInstance: AxiosInstance) => {
     // Request interceptor
     axiosInstance.interceptors.request.use(
          (config: InternalAxiosRequestConfig) => {
               const state = useAuthStore.getState();
               const { token, isTokenExpired, logout } = state;

               // Public routes
               const publicEndpoints = [
                    "/auth/login",
                    "/auth/forgot-password",
                    "/auth/reset-password",
               ];
               const isPublic = publicEndpoints.some((url) => config.url?.includes(url));

               if (!isPublic) {
                    if (!token) {
                         logout();
                         return Promise.reject(new Error("No authentication token"));
                    }

                    if (isTokenExpired(token)) {
                         logout();
                         return Promise.reject(new Error("Token expired"));
                    }

                    config.headers = config.headers ?? {};
                    (config.headers as any)["Authorization"] = `Bearer ${token}`;
               }

               return config;
          },
          (error) => Promise.reject(error)
     );

     // Response interceptor
     axiosInstance.interceptors.response.use(
          (response) => response,
          (error) => {
               const { response } = error;
               const state = useAuthStore.getState();

               if (response?.status === 401) {
                    state.logout();
               }

               if (response?.status === 403) {
                    console.warn("Forbidden (403) - permission denied");
               }

               return Promise.reject(error);
          }
     );
};

export default setupAxiosInterceptors;
