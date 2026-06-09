import type { InvoiceConfig } from './invoice-schema';

export const exampleInvoiceConfig: InvoiceConfig = {
  issuer: {
    companyName: 'EXAMPLE STUDIO PTY LTD',
    abn: 'ABN 11 222 333 444',
    acn: 'ACN 222 333 444',
    businessDescription: 'Australian Proprietary Company / Product Design Services',
    addressLine1: '100 Example Street',
    addressLine2: 'Sydney NSW 2000',
    contactLine: 'hello@example.studio | https://example.studio',
    bankDetails: {
      accountName: 'EXAMPLE STUDIO PTY LTD',
      bank: 'Example Bank',
      bsb: '000111',
      account: '123456789'
    },
    paymentLink: 'https://example.studio/pay',
    footerText: 'Thank you for your business'
  },
  invoice: {
    invoiceNumber: 'INV-2026-0001',
    date: '9 Jun 2026',
    dueDate: '16 Jun 2026',
    poNumber: 'PO-EXAMPLE-2026-06',
    billTo: {
      company: 'Example Client Pty Ltd',
      abn: 'ABN 55 666 777 888',
      attention: 'Accounts Payable'
    },
    items: [{
      description: 'Monthly Subscription - Example Service, Jun 2026',
      unitPrice: 181.82,
      quantity: 1,
      amount: 181.82
    }],
    subtotal: 181.82,
    gstAmount: 18.18,
    total: 200.00,
    totalLabel: 'Amount Due (inc GST)',
    paymentTerms: [
      'Due: $200.00 inc GST',
      'One-off invoice - June 2026'
    ],
    gst: 'GST (10%)'
  }
};
