import Invoice from '@/components/Invoice';
import { loadInvoiceConfig } from '@/lib/invoice-config';

export default function Home() {
  const config = loadInvoiceConfig();
  return <Invoice data={config} />;
}
