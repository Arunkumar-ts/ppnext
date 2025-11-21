export interface RFQDetail {
  DetailID: string;
  RFQID: string;
  ItemID: string;
  Quantity: number;
  UnitID: string;
  CreatedOn?: string | Date; 
}

export interface RFQSupplier {
  RFQSupplierID: string;
  RFQID: string;
  SupplierID: string;
  SentDate?: string | Date;
  Status: string;
}

export interface RFQMaster {
  RFQID: string;
  RFQCode: string;
  RFQDate: string | Date;
  RequiredByDate: string | Date;
  Remarks: string;
  Status: string;
  RFQDetail: RFQDetail[];
  RFQSupplier: RFQSupplier[];
}

export interface RFQListParams {
  page: number;
  limit: number;
  search?: string;
  status?: string;
}

interface TransformedRFQItem {
  ItemID: string;
  Quantity: number;
  UnitID: string;
}

export interface TransformedRFQ {
  RFQDate: string; 
  RFQCode: string;
  RequiredByDate: string; 
  Remarks: string;
  items: TransformedRFQItem[];
  Suppliers: string[]; 
}
