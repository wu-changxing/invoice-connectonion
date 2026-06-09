'use client';

import PDFPreview from './PDFPreview';
import { exampleInvoiceConfig } from '@/lib/invoice-example';
import type { InvoiceConfig } from '@/lib/invoice-schema';

export default function Invoice({ data = exampleInvoiceConfig }: { data?: InvoiceConfig }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex items-center justify-between p-4 bg-white border-b shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800">Tax Invoice - {data.invoice.billTo.company}</h2>
        <a
          href="/api/invoice.pdf"
          className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
        >
          Download PDF
        </a>
      </div>
      <PDFPreview data={data} />
    </div>
  );
}
