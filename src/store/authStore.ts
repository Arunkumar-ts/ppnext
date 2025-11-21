import { create } from "zustand";
import { AuthState, User } from "../types/user.types";
import { devtools } from "zustand/middleware";
import { jwtDecode } from "jwt-decode";
import authService from "@/services/authService";

interface AuthStore extends AuthState {
     login: (credentials: { username: string; password: string }) => Promise<void>;
     logout: () => void;
     hydrateAuth: () => Promise<void>;
     isTokenExpired: (token?: string) => boolean;
     setLoading: (loading: boolean) => void;
     clearError: () => void;
}

export const useAuthStore = create<AuthStore>()(
     devtools(
          (set, get) => ({
               user: null,
               token: null,
               isAuthenticated: false,
               loading: false,
               error: null,
               hydrated: false,

               login: async (credentials) => {
                    set({ loading: true, error: null });
                    try {
                         const response = await authService.login(credentials);
                         if (!response.success) {
                              set({
                                   user: null,
                                   isAuthenticated: false,
                                   loading: false,
                                   error: response.message,
                              });
                              throw new Error(response.message);
                         }
                         const { access_token: token, user: userData } = response.data;

                         const transformedUser: User = {
                              UserID: userData.UserID,
                              UserName: userData.UserName,
                              FullName: userData.FullName,
                              Email: userData.Email,
                              MobileNumber: userData.MobileNumber,
                              RoleName: userData.role.RoleName,
                              roleDetails: {
                                   RoleID: userData.role.RoleID,
                                   RoleName: userData.role.RoleName,
                                   Description: userData.role.Description,
                              },
                              branch: {
                                   BranchID: userData.branch.BranchID,
                                   BranchName: userData.branch.BranchName,
                                   BranchCode: userData.branch.BranchCode,
                              },
                              company: {
                                   CompanyID: userData.branch.company.CompanyID,
                                   CompanyName: userData.branch.company.CompanyName,
                              },
                              LastLogin: userData.LastLogin,
                              CreatedOn: userData.CreatedOn,
                         };
                         localStorage.setItem("token", token);
                         set({
                              user: transformedUser,
                              isAuthenticated: true,
                              token,
                              loading: false,
                              error: null,
                         });
                    } catch (error: any) {
                         set({
                              isAuthenticated: false,
                              loading: false,
                              error: error.message,
                         });
                         throw error;
                    }
               },

               logout: () => {
                    localStorage.removeItem("token");
                    set({
                         user: null,
                         isAuthenticated: false,
                         token: null,
                         loading: false,
                         error: null,
                    });
               },

               hydrateAuth: async () => {
                    set({ loading: true, hydrated: false });
                    const token = localStorage.getItem("token");
                    if (!token) {
                         console.log("Auth Store: No token found, skipping hydration");
                         set({ loading: false, hydrated: true });
                         return;
                    }

                    try {
                         const state = get();
                         if (state.isTokenExpired(token)) {
                              state.logout();
                              set({ hydrated: true });
                              return;
                         }
                         set({
                              token,
                         });

                         const response = await authService.getCurrentUser();
                         if (!response.success) {
                              set({
                                   user: null,
                                   loading: false,
                                   isAuthenticated: false,
                                   error: response.message,
                                   hydrated: true,
                              });
                              return;
                         }
                         const userData = response.data;
                         const transformedUser: User = {
                              UserID: userData.UserID,
                              UserName: userData.UserName,
                              FullName: userData.FullName,
                              Email: userData.Email,
                              MobileNumber: userData.MobileNumber,
                              RoleName: userData.role.RoleName,
                              roleDetails: {
                                   RoleID: userData.role.RoleID,
                                   RoleName: userData.role.RoleName,
                                   Description: userData.role.Description,
                              },
                              branch: {
                                   BranchID: userData.branch.BranchID,
                                   BranchName: userData.branch.BranchName,
                                   BranchCode: userData.branch.BranchCode,
                              },
                              company: {
                                   CompanyID: userData.branch.company.CompanyID,
                                   CompanyName: userData.branch.company.CompanyName,
                              },
                              LastLogin: userData.LastLogin,
                              CreatedOn: userData.CreatedOn,
                         };

                         set({
                              user: transformedUser,
                              isAuthenticated: true,
                              loading: false,
                              hydrated: true,
                         });
                         console.log("Auth Store: Hydration successful");
                    } catch (userError: any) {
                         console.warn("Auth Store: Failed to fetch user data:", userError);
                         if (
                              userError.response?.status === 401 ||
                              userError.response?.status === 403
                         ) {
                              get().logout();
                              return;
                         }
                         set({ loading: false, hydrated: true });
                    }
               },

               isTokenExpired: (token?: string) => {
                    const tokenToCheck = token || get().token;
                    if (!tokenToCheck) return true;
                    try {
                         const decoded = jwtDecode<{ exp: number }>(tokenToCheck);
                         const currentTime = Date.now() / 1000;
                         const bufferTime = 60;
                         return decoded.exp < currentTime + bufferTime;
                    } catch (error) {
                         console.warn("Auth Store: Error decoding token:", error);
                         return true;
                    }
               },

               setLoading: (loading) => {
                    set({ loading });
               },

               clearError: () => {
                    set({ error: null });
               },
          }),
          {
               name: "auth-store",
          }
     )
);