export interface User {
     UserID: string;
     UserName: string;
     FullName: string;
     Email: string;
     MobileNumber?: string;
     RoleName?: string;
     roleDetails?: {
          RoleID: string;
          RoleName: string;
          Description?: string;
     };
     branch?: {
          BranchID: string;
          BranchName: string;
          BranchCode: string;
     };
     company?: {
          CompanyID: string;
          CompanyName: string;
     };
     LastLogin?: Date | string;
     CreatedOn?: Date | string;
}

export interface AuthState {
     user: User | null;
     token: string | null;
     isAuthenticated: boolean;
     loading: boolean;
     error: string | null;
     hydrated: boolean;
}