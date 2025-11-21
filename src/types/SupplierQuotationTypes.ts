export interface SupplierQuotationDetail {
  DetailID: string;
  QuotationID: string;
  ItemID: string;
  ItemName?: string;
  Quantity: number; 
  RequiredQuantity: number; 
  UnitID: string;
  UnitName?: string;
  Rate: number;
  Discount: number;
  TaxPercentage: number;
  Total: number;
  CreatedOn?: string | Date;
}

export interface SupplierQuotationMaster {
  QuotationID: string;
  QuotationNo: string;
  RFQID: string;
  RFQCode?: string;
  SupplierID: string;
  SupplierName?: string;
  QuotationDate: string | Date;
  ValidityDate: string | Date;
  PaymentTerms: string;
  DeliveryPeriod: string;
  FreightTerms: string;
  Status: string;
  Remarks: string;
  GrandTotal: number;
  QuotationDetail: SupplierQuotationDetail[];
  CreatedOn?: string | Date;
  CreatedBy?: string;
}

export interface SupplierQuotationListParams {
  page: number;
  limit: number;
  status?: string;
  supplierId?: string;
  rfqId?: string;
  validityDate?: string;
}

