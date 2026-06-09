import React from 'react';
import path from 'node:path';
import { renderToFile } from '@react-pdf/renderer';
import InvoicePDF from '../src/components/InvoicePDF';
import { loadInvoiceConfig } from '../src/lib/invoice-config';

async function main() {
  const config = loadInvoiceConfig();
  const outputArg = process.argv[2];
  const outputPath = outputArg
    ? path.resolve(process.cwd(), outputArg)
    : path.resolve(process.cwd(), `Invoice_${config.invoice.invoiceNumber}.pdf`);

  await renderToFile(<InvoicePDF data={config} />, outputPath);
  console.log(outputPath);
}

main().catch((error) => {
  console.error('Failed to generate invoice PDF.');
  console.error(error);
  process.exit(1);
});
