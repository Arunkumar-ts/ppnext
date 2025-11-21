import api from "@/util/api";

export class PermissionService {
  private readonly baseUrl = "/auth/check-permission";
  async getPermissions(moduleName: string) {
    try {
        const response = await api.get(this.baseUrl, {params:{ moduleName }});
        return {
          read: response.data?.read ?? false,
          create: response.data?.create ?? false,
          update: response.data?.update ?? false,
          delete: response.data?.delete ?? false,
        };
    } catch (error) {
        console.error("Failed to fetch permissions:", error);
        throw error
    }
    
  }
}

export const permissionService = new PermissionService();