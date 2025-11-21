export interface GRNDetail {
  GRNDetailID?: string;
  GRNID?: string;
  ItemID: string;
  ItemName?: string;
  OrderedQty: number;
  ReceivedQty: number;
  RejectedQty: number;
  Remarks?: string;
  Rate?: number;
  Value?: number;
  Tax_Percentage?: number;
  Tax_Amount?: number;
  Amount?: number;
}

export interface GRNMaster {
  GRNID?: string;
  GRNCode?: string;
  POID: string;
  POCode?: string;
  GRNDate: string | Date;
  SupplierID: string;
  SupplierName?: string;
  WarehouseID: string;
  WarehouseName?: string;
  ReceivedBy: string;
  ReceivedByName?: string;
  Remarks?: string;
  Status: "Draft" | "Approved" | "Rejected" | "Posted" | "Invoiced";
  CreatedBy?: string;
  CreatedOn?: string | Date;
  UpdatedOn?: string | Date;
  GRNDetail?: GRNDetail[];
}

export interface GRNFormData {
  GRNCode?: string;
  POID: string;
  GRNDate: string | Date;
  SupplierID: string;
  WarehouseID: string;
  ReceivedBy: string;
  Remarks?: string;
  Status: "Draft" | "Approved" | "Rejected" | "Posted" | "Invoiced";
  Details: GRNDetail[];
}

export interface GRNListParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  status?: string;
  supplierID?: string;
  grnDate?: string;
}

export interface PurchaseOrderOption {
  POID: string;
  POCode: string;
  PODate: string | Date;
  SupplierID: string;
  SupplierName?: string;
  WarehouseID: string;
  WarehouseName?: string;
  TotalAmount: number;
  Status: string;
}

export interface WarehouseOption {
  WarehouseID: string;
  WarehouseName: string;
  WarehouseCode?: string;
  Location?: string;
}

export interface UserOption {
  UserID: string;
  FirstName: string;
  LastName: string;
  Email?: string;
}
