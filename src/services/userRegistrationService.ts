import api from "@/util/api";
import { UserRegistrationFormData, UserListParams } from "../types";

export class UserRegistrationService {
  private readonly baseUrl = "/users";

  async getUsers(params: UserListParams) {
    const response = await api.get(this.baseUrl, { params });
    const responseData = response.data;

    if (!responseData.success) {
      return {
        data: [],
        total: 0,
        page: params.page || 1,
        totalPages: 0,
        message: responseData.message,
      };
    }

    const users = responseData.data.data.map((user: any) => ({
      id: user.UserID,
      username: user.UserName,
      fullName: user.FullName,
      email: user.Email,
      mobileNumber: user.MobileNumber,
      role: user.role.RoleName,
      roleId: user.role.RoleID,
      branchId: user.branch.BranchID,
      isActive: user.IsActive,
      lastLogin: user.LastLogin,
      createdOn: user.CreatedOn,
      roleDetails: user.roleDetails,
      branch: user.branch,
    }));

    const transformedData = {
      data: users,
      total: responseData.data.total,
      page: responseData.data.page,
      totalPages: responseData.data.totalPages,
      message: responseData.message,
    };
    return transformedData;
  }

  async createUser(userData: UserRegistrationFormData) {
    const backendData = {
      UserName: userData.username,
      PasswordHash: userData.password,
      FullName: userData.fullName,
      Email: userData.email,
      MobileNumber: userData.mobileNumber,
      BranchID: userData.branchId,
      UserRoleID: userData.roleId,
      IsActive: userData.isActive,
    };
    const response = await api.post(this.baseUrl, backendData);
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
  }

  async getRoles() {
    const response = await api.get("/roles", { params: { isActive: true } });
    const responseData = response.data;
    if (!responseData.success) return;
    const transformedRoles = responseData.data.data.map((role: any) => ({
      id: role.RoleID,
      name: role.RoleName,
    }));
    return transformedRoles;
  }

  async getBranches() {
    const response = await api.get("/branches", { params: { isActive: true } });
    const responseData = response.data;
    if (!responseData.success) return;
    const transformedBranches = responseData.data.data.map((branch: any) => ({
      id: branch.BranchID,
      name: branch.BranchName,
      code: branch.BranchCode,
    }));
    return transformedBranches;
  }

  async updateUser(id: string, userData: Partial<UserRegistrationFormData>) {
    const backendData: any = {};
    if (userData.username !== undefined)
      backendData.UserName = userData.username;
    if (userData.fullName !== undefined)
      backendData.FullName = userData.fullName;
    if (userData.email !== undefined) backendData.Email = userData.email;
    if (userData.mobileNumber !== undefined)
      backendData.MobileNumber = userData.mobileNumber;
    if (userData.branchId !== undefined)
      backendData.BranchID = userData.branchId;
    if (userData.roleId !== undefined) backendData.UserRoleID = userData.roleId;
    if (userData.isActive !== undefined)
      backendData.IsActive = userData.isActive;

    const response = await api.put(`${this.baseUrl}/${id}`, backendData);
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
  }

  async deleteUser(id: string) {
    const response = await api.delete(`${this.baseUrl}/${id}`);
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
  }

  async resetUserPassword(id: string, newPassword: string) {
    const response = await api.put(`${this.baseUrl}/${id}/reset-password`, {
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
  }

  async toggleUserStatus(id: string) {
    const response = await api.put(`${this.baseUrl}/${id}/toggle-status`);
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
  }
}

export const userRegistrationService = new UserRegistrationService();
