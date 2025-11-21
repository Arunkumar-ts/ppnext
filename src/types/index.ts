// Zustand user state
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

// Zustand auth state
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  hydrated: boolean;
}

// User Regisration Module
export interface UserRegistration {
  id: string;
  username: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  role: string;
  roleId: string;
  branchId?: string;
  isActive: boolean;
  lastLogin?: string;
  createdOn?: string;
  roleDetails?: UserRole;
  branch?: Branch;
}
export interface UserListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  roleId?: string;
  branchId?: string;
  isActive?: boolean;
}
export interface UserListFilters {
  search: string;
  roleId?: string;
  branchId?: string;
  isActive?: boolean;
}
export interface UserRegistrationFormData {
  username: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  password: string;
  confirmPassword: string;
  roleId: string;
  branchId?: string;
  isActive: boolean;
}

// Role Master Module
export interface UserRole {
  id: string;
  name: string;
  description?: string;
}
export interface RoleMaster {
  id: string;
  roleName: string;
  description?: string;
  isActive: boolean;
  userCount?: number;
}
export interface RoleListFilters {
  search: string;
  isActive?: boolean;
}
export interface RoleListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  isActive?: boolean;
}
export interface RoleMasterFormData {
  roleName: string;
  description?: string;
  isActive: boolean;
}

// Branch Master Module
export interface Branch {
  id: string;
  name: string;
  code: string;
  address?: string;
  phone?: string;
  email?: string;
  isActive: boolean;
}

// Company Master Module
export interface Company {
  id: string;
  name: string;
  code?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  isActive: boolean;
}

// Branch Type Types
export interface BranchType {
  BranchTypeID: string;
  BranchTypeCode?: string;
  BranchTypeName?: string;
  Description?: string;
  IsActive: boolean;
  CreatedOn?: string;
  updatedOn?: string;
}

export interface BranchTypeFormData {
  BranchTypeCode: string;
  BranchTypeName: string;
  Description?: string;
  IsActive: boolean;
}

export interface BranchTypeListFilters {
  search: string;
  IsActive?: boolean;
}

export interface BranchTypeListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  isActive?: boolean;
}

// Company Master Types
export interface CompanyMaster {
  id: string;
  CompanyName: string;
  GSTIN?: string;
  PAN?: string;
  AddressLine1?: string;
  AddressLine2?: string;
  City?: string;
  State?: string;
  Pincode?: string;
  Country?: string;
  ContactPerson?: string;
  ContactEmail?: string;
  ContactPhone?: string;
  LandlineNumber?: string;
  LogoPath?: string;
  IsActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CompanyMasterFormData {
  CompanyName: string;
  GSTIN?: string;
  PAN?: string;
  AddressLine1?: string;
  AddressLine2?: string;
  City?: string;
  State?: string;
  Pincode?: string;
  Country?: string;
  ContactPerson?: string;
  ContactEmail?: string;
  ContactPhone?: string;
  LandlineNumber?: string;
  LogoPath?: string;
  IsActive: boolean;
}

// Branch Master Types
export interface BranchMaster {
  BranchID: string;
  CompanyID: string;
  BranchCode: string;
  BranchName: string;
  BranchTypeID: string;
  GSTIN?: string;
  AddressLine1?: string;
  AddressLine2?: string;
  City?: string;
  State?: string;
  Pincode?: string;
  Country?: string;
  ContactPerson?: string;
  ContactEmail?: string;
  ContactPhone?: string;
  Notes?: string;
  IsActive: boolean;
  CreatedBy?: string;
  CreatedOn?: string;
  ModifiedBy?: string;
  ModifiedOn?: string;
  Company?: {
    id: string;
    CompanyID?: string;
    CompanyName: string;
  };
  BranchType?: {
    id: string;
    BranchTypeID: string;
    BranchTypeName: string;
    BranchTypeCode: string;
  };
}

export interface BranchMasterFormData {
  BranchCode: string;
  BranchName: string;
  BranchTypeID: string;
  CompanyID?: string;
  GSTIN?: string;
  AddressLine1?: string;
  AddressLine2?: string;
  City?: string;
  State?: string;
  Pincode?: string;
  Country?: string;
  ContactPerson?: string;
  ContactEmail?: string;
  ContactPhone?: string;
  Notes?: string;
  IsActive: boolean;
}

export interface BranchMasterListFilters {
  search: string;
  BranchTypeID?: string;
  IsActive?: boolean;
}

export interface BranchMasterListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  BranchTypeID?: string;
  IsActive?: boolean;
}

export interface UserBranchMappingListParams {
  page: number;
  limit: number;
  search: string;
  userID?: string;
  branchID?: string;
}

export interface UserBranchMappingFormData {
  userId: string;
  branchIds: string[];
}

// Accounting Year interfaces
export interface AccountingYear {
  AccountingYearID: string;
  YearCode: string;
  StartDate: string | Date;
  EndDate: string | Date;
  IsClosed: boolean;
  ClosedOn?: string | Date | null;
  Notes?: string;
  CreatedAt: string | Date;
  encryptedId?: string;
}

export interface AccountingYearFormData {
  YearCode: string;
  StartDate: string | Date;
  EndDate: string | Date;
  Notes?: string;
  IsClosed?: boolean;
  ClosedOn?: string | Date | null;
}

export interface AccountingYearListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  IsClosed?: boolean;
}

// Master Data Interfaces

// Module Master Interface
export interface ModuleMaster {
  ModuleID: string;
  ModuleName: string;
}

export interface ModuleMasterListParams {
  page: number;
  limit: number;
  search?: string;
}

// Action Master Interface
export interface ActionMaster {
  ActionID: string;
  ActionName: string;
}

export interface ActionMasterListParams {
  page: number;
  limit: number;
  search?: string;
}

// Tax Master Interface
export interface TaxMaster {
  TaxID: string;
  TaxName: string;
  CGST: number;
  SGST: number;
  IGST: number;
  CESS: number;
  IsActive: boolean;
}

export interface TaxMasterFormData {
  TaxName: string;
  CGST: number;
  SGST: number;
  IGST: number;
  CESS: number;
  IsActive?: boolean;
}

export interface TaxMasterListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  IsActive?: boolean;
}

// Unit Master Interface
export interface UnitMaster {
  UnitID: string;
  UnitName: string;
  UnitCode: string;
  UnitShortName?: string;
  UnitType?: string;
  ConversionFactor?: number;
  IsActive: boolean;
}

export interface UnitMasterFormData {
  UnitName: string;
  UnitCode: string;
  UnitShortName?: string;
  UnitType?: string;
  ConversionFactor?: number;
  IsActive?: boolean;
}

export interface UnitMasterListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  IsActive?: boolean;
}

// Category Master Interface
export interface CategoryMaster {
  CategoryID: string;
  CategoryName: string;
  Description?: string;
  IsActive: boolean;
  WarehouseID: string;
  WarehouseName?: string;
}

export interface CategoryMasterFormData {
  CategoryName: string;
  Description?: string;
  WarehouseID: string;
  IsActive?: boolean;
}

export interface CategoryMasterListParams {
  page: number;
  limit: number;
  search?: string;
  warehouseID?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  isActive?: boolean;
}

// Subcategory Master Interface
export interface SubcategoryMaster {
  SubcategoryID: string;
  CategoryID: string;
  SubcategoryName: string;
  Description?: string;
  IsActive: boolean;
  Category?: CategoryMaster;
}

export interface SubcategoryMasterFormData {
  CategoryID: string;
  SubcategoryName: string;
  Description?: string;
  IsActive?: boolean;
}

export interface SubcategoryMasterListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  isActive?: boolean;
  CategoryID?: string;
}

// Vendor Category Master
export interface VendorCategoryMaster {
  VendorCategoryID: string;
  VendorCategoryName: string;
  Description: string;
  IsActive: boolean;
}

export interface VendorCategoryMasterFormData {
  VendorCategoryName: string;
  Description: string;
  IsActive?: boolean;
}

export interface VendorCategoryMasterListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  IsActive?: boolean;
}

// Warehouse Master
export interface WarehouseMaster {
  WarehouseID: string;
  WarehouseName: string;
  BranchID: string;
  Address: string;
  ContactPerson: string;
  ContactNumber: string;
  IsDefault: boolean;
  IsActive: boolean;
  BranchName: string;
}
export interface WarehouseMasterFormData {
  WarehouseName?: string;
  BranchID?: string;
  Address?: string;
  ContactPerson?: string;
  ContactNumber?: string;
  IsDefault?: boolean;
  IsActive?: boolean;
}
export interface WarehouseMasterListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  IsActive?: boolean;
}

// Brand Master Interface
export interface BrandMaster {
  id: string;
  BrandID: string;
  BrandName: string;
  Description: string;
  IsActive: boolean;
}

export interface BrandMasterFormData {
  BrandName: string;
  Description: string;
  IsActive?: boolean;
}

export interface BrandMasterListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  IsActive?: boolean;
}

// Item Master Interface
export interface ItemMaster {
  ItemID: string;
  ItemCode: string;
  ItemName: string;
  CategoryID: string;
  SubcategoryID?: string;
  BrandID?: string;
  UnitID: string;
  TaxID: string;
  PurchasePrice: number;
  SellingPrice: number;
  ReorderLevel: number;
  BranchID: string;
  IsActive: boolean;
  IsBOM: boolean;
  category?: CategoryMaster;
  subcategory?: SubcategoryMaster;
  brand?: BrandMaster;
  unit?: UnitMaster;
  tax?: TaxMaster;
  OpeningStock?: OpeningStockMaster;
}

export interface ItemMasterFormData {
  ItemCode: string;
  ItemName: string;
  CategoryID: string;
  SubcategoryID?: string;
  BrandID?: string;
  UnitID: string;
  TaxID: string;
  PurchasePrice: number;
  SellingPrice: number;
  ReorderLevel?: number;
  BranchID: string;
  IsActive?: boolean;
  IsBOM?: boolean;
}

export interface ItemMasterListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  isActive?: boolean;
  isBOM?: boolean;
  categoryId?: string;
  subcategoryId?: string;
  warehouseId?: string;
  brandId?: string;
  unitId?: string;
  taxId?: string;
  branchId?: string;
  minPrice?: number;
  maxPrice?: number;
  createdOn?: string;
}

// Vendor master
export interface VendorMaster {
  VendorID: string;
  VendorCode: string;
  VendorName: string;
  VendorType: string;
  VendorCategoryID: string;
  ContactPerson: string;
  MobileNumber: string;
  Email: string;
  AddressLine1: string;
  AddressLine2: string;
  City: string;
  State: string;
  Pincode: string;
  GSTIN: string;
  PAN: string;
  FSSAI: string;
  BankName: string;
  BankAccountNumber: string;
  IFSCCode: string;
  CreditDays: number;
  CreditLimit: number;
  BranchID: string;
  IsActive: boolean;
  Category?: string;
  VendorCategory?: VendorCategoryMaster;
  Branch?: BranchMaster;
}

export interface VendorMasterFormData {
  VendorCode: string;
  VendorName: string;
  VendorType: string;
  VendorCategoryID?: string;
  ContactPerson?: string;
  MobileNumber?: string;
  Email?: string;
  AddressLine1?: string;
  AddressLine2?: string;
  City?: string;
  State?: string;
  Pincode?: string;
  GSTIN?: string;
  PAN?: string;
  FSSAI?: string;
  BankName?: string;
  BankAccountNumber?: string;
  IFSCCode?: string;
  CreditDays?: number;
  CreditLimit?: number;
  BranchID?: string;
  IsActive?: boolean;
}

export interface VendorMasterListParams {
  page: number;
  limit: number;
  search?: string;
  vendorType?: string;
  branchId?: string;
  vendorCategoryId?: string;
  IsActive?: boolean;
}

export interface OpeningStockMaster {
  ItemID: string;
  WarehouseID: string;
  OpeningQty: number;
  Rate: number;
  OpeningStockID?: string;
}
export interface RolePermission {
  RoleID: string;
  ModuleID: string;
  Actions: { ActionID: string; IsAllowed: boolean }[];
}

export interface RolePermissionMaster {
  PermissionID?: string;
  RoleID: string;
  ModuleID: string;
  ActionID: string;
  IsAllowed: boolean;
}

export interface BOMMaster {
  BOMID: string;
  FinishedItemID: string;
  FinishedItemName :string;
  BOMCode: string;
  VersionNumber: string;
  EffectiveFrom: string | Date;
  BranchID: string;
  BranchName: string;
  Remarks: string;
  IsActive: boolean;
  details?: BOMDetailsData[];
}
export interface BOMParams {
  page?: number;
  limit?: number;
  search?: string;
  branchId?: string;
  finishedItemId?: string;
  isActive?: boolean;
}

export interface BOMDetailsData {
  ComponentItemID: string;
  Quantity: number;
  UnitID: string;
  BOMDetailID?: string;
  ScrapPercentage?: number;
  Notes: string;
  componentItem?: {
    ItemName?: string;
    ItemCode?: string;
  };
}
export interface BOMMasterFormData {
  BOMID?: string;
  FinishedItemID: string;
  BOMCode: string;
  VersionNumber: string;
  EffectiveFrom: string | Date;
  BranchID: string;
  Remarks?: string;
  IsActive: boolean;
  Components: BOMDetailsData[];
}

export interface ProductionMaster {
  ProductionID: string;
  ProductionCode: string;
  ProductionDate: string | Date;
  FinishedItemID: string;
  BOMID: string;
  ProductionQuantity: number;
  Remarks: string | null;
  IsActive: boolean;
  FinishedItem: {
    ItemCode: string;
    ItemName: string;
    ItemStock: {
      StockID: string;
      ItemID: string;
      WarehouseID: string;
      CurrentStock: string;
      LastUpdatedOn: string | Date;
    };
  };
  BOM: {
    VersionNumber: string;
    BOMCode: string;
    BOMID: string;
  };
}

export interface ProductionmMasterFormParams {
  ProductionCode: string;
  ProductionDate: string | Date;
  FinishedItemID: string;
  BOMID: string;
  ProductionQuantity: number;
  Remarks?: string;
  IsActive: boolean;
}

export interface ProductionmMasterListParams {
  page: number;
  limit: number;
  search?: string;
  IsActive?: boolean;
}
export interface CategoriesOptions {
  CategoryID: string;
  CategoryName: string;
}

export interface BrandsOptions {
  BrandID: string;
  BrandName: string;
}
export interface UnitsOptions {
  UnitID: string;
  UnitName: string;
}
export interface TaxesOptions {
  TaxID: string;
  TaxName: string;
}
export interface BranchesOptions {
  BranchID: string;
  BranchName: string;
}
export interface SubcategoriesOptions {
  SubcategoryID: string;
  SubcategoryName: string;
}
export interface ItemsOptions {
  ItemID: string;
  ItemName: string;
  PIRate?: number;
  PITaxPercent?: number; 
}
export interface VendorCategoriesOptions {
  VendorCategoryID: string;
  VendorCategoryName: string;
}
export interface VendorsOptions {
  VendorID: string;
  VendorName: string;
  VendorCode: string;
}

export interface WarehouseOptions {
  WarehouseID: string;
  WarehouseName: string;
}

export interface RFQOptions {
  RFQID: string;
  RFQCode: string;
}

export interface PurchaseOrderDetail {
  PODetailID?: string;
  POID?: string;
  ItemID: string;
  ItemName?: string;
  OrderedQty: number;
  Rate: number;
  Value: number;
  Discount: number;
  TaxPercent: number;
  TaxAmount: number;
  LineTotal: number;
  Status?: string;
}

export interface PurchaseOrderMaster {
  POID?: string;
  PONumber?: string;
  POCode?: string;
  QuotationID?: string | null;
  RFQID?: string | null;
  SupplierID: string;
  SupplierName?: string;
  PODate: string | Date;
  DeliveryDate: string | Date;
  PaymentTerms?: string;
  ShippingAddress?: string;
  BillingAddress?: string;
  TotalAmount: number;
  Status: string;
  CreatedBy?: string;
  CreatedOn?: string | Date;
  PurchaseOrderDetail?: PurchaseOrderDetail[];
}

export interface PurchaseOrderFormData {
  POCode?: string;
  QuotationID?: string | null;
  RFQID?: string | null;
  SupplierID: string;
  PODate: string | Date;
  DeliveryDate: string | Date;
  PaymentTerms?: string;
  ShippingAddress?: string;
  BillingAddress?: string;
  TotalAmount: number;
  Status: string;
  Details: PurchaseOrderDetail[];
}

export interface PurchaseOrderListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  status?: string;
  supplierId?: string;
  deliveryDate?: string;
}