interface SupplierQuotationDetail {
  QuotationDetailID: string;
  QuotationID: string;
  ItemID: string;
  RequiredQuantity: string;
  Quantity: string;
  UnitID: string;
  Rate: string;
  Discount: string;
  TaxPercent: string;
  TotalAmount: string;
  ItemMaster: {
    ItemID: string;
    ItemCode: string;
    ItemName: string;
  };
  Unit: {
    UnitID: string;
    UnitName: string;
  };
}

export interface SupplierQuotation {
  QuotationID: string;
  SupplierID: string;
  SupplierName: string;
  RFQID: string;
  SupplierMobile: string;
  SupplierEmail: string;
  QuotationNo: string;
  ValidityDate: string;
  DeliveryPeriod: string;
  PaymentTerms: string;
  FreightTerms: string;
  QuantityMatchPercent: number;
  RateVariancePercent: number;
  SupplierQuality: number;
  Status: string;
  items: number;
  SupplierQuotationDetail: SupplierQuotationDetail[];
}
