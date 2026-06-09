'use client';

import { PDFViewer } from '@react-pdf/renderer';
import InvoicePDF from './InvoicePDF';
import { useEffect, useState } from 'react';
import { exampleInvoiceConfig } from '@/lib/invoice-example';
import type { InvoiceConfig } from '@/lib/invoice-schema';

interface PDFPreviewProps {
  data?: InvoiceConfig;
}

export default function PDFPreview({ data = exampleInvoiceConfig }: PDFPreviewProps) {
  const [isClient, setIsClient] = useState(false);
  const pdfKey = JSON.stringify(data);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading PDF preview...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen">
      <PDFViewer key={pdfKey} width="100%" height="100%">
        <InvoicePDF data={data} />
      </PDFViewer>
    </div>
  );
}
