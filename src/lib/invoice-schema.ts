export interface InvoiceParty {
  company: string;
  abn?: string;
  attention?: string;
  address?: string;
}

export interface InvoiceItem {
  description: string;
  unitPrice: number;
  quantity: number;
  amount: number;
}

export interface InvoiceBankDetails {
  accountName?: string;
  bank: string;
  bsb: string;
  account: string;
}

export interface InvoiceIssuer {
  companyName: string;
  abn: string;
  acn?: string;
  businessDescription?: string;
  addressLine1?: string;
  addressLine2?: string;
  contactLine?: string;
  logoPath?: string;
  bankDetails: InvoiceBankDetails;
  paymentLink?: string;
  footerText?: string;
}

export interface InvoiceDocument {
  invoiceNumber: string;
  documentTitle?: string;
  currencyCode?: string;
  currencySymbol?: string;
  date: string;
  dueDate: string;
  poNumber: string;
  billTo: InvoiceParty;
  items: InvoiceItem[];
  subtotal?: number;
  gstAmount?: number;
  total: number;
  totalLabel?: string;
  paymentTerms?: string[];
  projectNote?: string;
  projectSubtotal?: number;
  projectGstAmount?: number;
  projectTotal?: number;
  remainingBalance?: number;
  gst: string;
}

export interface InvoiceConfig {
  issuer: InvoiceIssuer;
  invoice: InvoiceDocument;
}
