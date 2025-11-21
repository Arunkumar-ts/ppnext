import api from "../util/api";

export interface LoginCredentials {
     username: string;
     password: string;
}

export interface ChangePasswordData {
     currentPassword: string;
     newPassword: string;
}
export interface ChangePasswordData3 {
     currentPassword: string;
     newPassword: string;
     confirmPassword: string;
}

export const authService = {
     async login(credentials: LoginCredentials) {
          const response = await api.post("/auth/login", credentials);
          const authData = response.data;
          return authData;
     },

     async getCurrentUser() {
          const response = await api.get("/auth/profile");
          const userData = response.data;
          return userData;
     },

     async forgotPassword(email: string) {
          const response = await api.post("/auth/forgot-password", { email });
          const responseData = response.data;

          if (!responseData.success) {
               return {
                    success: false,
                    message: responseData.message,
               };
          }
          return {
               success: true,
               message: responseData.message,
          };
     },

     async resetPassword(verificationCode: string, newPassword: string) {
          const response = await api.post("/auth/reset-password", {
               verificationCode,
               newPassword,
          });
          const responseData = response.data;

          if (!responseData.success) {
               return {
                    success: false,
                    message: responseData.message,
               };
          }
          return {
               success: true,
               message: responseData.message,
          };
     },

     async changePassword(data: ChangePasswordData): Promise<{ message: string }> {
          const response = await api.put("/auth/change-password", data);
          return response.data;
     },

     async changePassword3(UserId: string, data: ChangePasswordData3) {
          const response = await api.put(`/users/${UserId}/change-password`, data);
          return response.data;
     },

};

export default authService;