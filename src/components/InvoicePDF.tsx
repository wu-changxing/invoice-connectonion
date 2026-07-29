import React from 'react';
import { Document, Page, Text, View, StyleSheet, Link } from '@react-pdf/renderer';
import type { InvoiceConfig } from '@/lib/invoice-schema';

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 11,
    padding: 0,
    backgroundColor: '#ffffff',
    lineHeight: 1.4,
    color: '#1a202c',
  },
  container: {
    backgroundColor: '#ffffff',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },
  accentLine: {
    height: 2,
    backgroundColor: '#a855f7',
    marginTop: 0,
  },
  header: {
    backgroundColor: '#1f2937',
    paddingVertical: 24,
    paddingHorizontal: 40,
    color: '#ffffff',
    marginBottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  logoContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 4,
    padding: 5,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 30,
    height: 30,
  },
  companyInfo: {
    color: '#ffffff',
    marginTop: 0,
    flex: 1,
  },
  companyName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
    letterSpacing: 0.5,
    fontFamily: 'Helvetica-Bold',
  },
  companyDetails: {
    fontSize: 10,
    opacity: 0.95,
    marginBottom: 2,
    fontWeight: 'normal',
    lineHeight: 1.4,
  },
  companyDetailsSecondary: {
    fontSize: 10,
    opacity: 0.85,
    marginBottom: 0,
    fontWeight: 'normal',
    lineHeight: 1.4,
  },
  invoiceTitle: {
    textAlign: 'right',
    marginTop: 0,
    flex: 0,
    alignItems: 'flex-end',
    minWidth: 240,
    paddingLeft: 20,
  },
  invoiceHeader: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 6,
    letterSpacing: 1.8,
    fontFamily: 'Helvetica-Bold',
    lineHeight: 0.9,
  },
  invoiceDetails: {
    fontSize: 14,
    opacity: 1,
    color: '#ffffff',
    marginBottom: 0,
    lineHeight: 1.4,
    marginTop: 0,
    fontWeight: 'normal',
    fontFamily: 'Helvetica-Bold',
  },
  content: {
    paddingHorizontal: 40,
    paddingTop: 35,
    paddingBottom: 30,
    backgroundColor: '#ffffff',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  billToSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  billToLeft: {
    flex: 1,
  },
  billToRight: {
    flex: 1,
    textAlign: 'right',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#374151',
    fontFamily: 'Helvetica-Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  billToText: {
    fontSize: 11,
    lineHeight: 1.6,
    color: '#334155',
  },
  dateInfo: {
    fontSize: 11,
    marginBottom: 4,
    color: '#334155',
    lineHeight: 1.5,
  },
  table: {
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 6,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#374151',
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  tableHeaderText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#ffffff',
    fontFamily: 'Helvetica-Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    backgroundColor: '#ffffff',
  },
  descriptionCell: {
    flex: 4,
    fontSize: 11,
    color: '#1f2937',
    lineHeight: 1.5,
  },
  priceCell: {
    flex: 1.2,
    fontSize: 11,
    textAlign: 'right',
    color: '#1f2937',
  },
  quantityCell: {
    flex: 0.8,
    fontSize: 11,
    textAlign: 'center',
    color: '#1f2937',
  },
  amountCell: {
    flex: 1.2,
    fontSize: 11,
    textAlign: 'right',
    color: '#1f2937',
    fontWeight: 'bold',
    fontFamily: 'Helvetica-Bold',
  },
  totalRow: {
    flexDirection: 'row',
    paddingVertical: 18,
    paddingHorizontal: 20,
    backgroundColor: '#059669',
    marginTop: 0,
  },
  totalLabel: {
    flex: 6.2,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
    fontFamily: 'Helvetica-Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  totalAmount: {
    flex: 1.2,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'right',
    color: '#ffffff',
    fontFamily: 'Helvetica-Bold',
  },
  paymentSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 22,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  bankDetails: {
    flex: 1,
    marginRight: 20,
    backgroundColor: '#f9fafb',
    padding: 16,
    minHeight: 124,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  paymentTerms: {
    flex: 1,
    backgroundColor: '#f9fafb',
    padding: 16,
    minHeight: 124,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  paymentTermsText: {
    fontSize: 9.5,
    color: '#4b5563',
    lineHeight: 1.35,
  },
  bankText: {
    fontSize: 10,
    lineHeight: 1.45,
    color: '#1f2937',
  },
  paymentLink: {
    fontSize: 9.5,
    color: '#2563eb',
    textDecoration: 'underline',
    lineHeight: 1.35,
    marginTop: 8,
  },
  footer: {
    textAlign: 'center',
    paddingVertical: 25,
    paddingHorizontal: 40,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    borderTopStyle: 'solid',
    backgroundColor: '#f9fafb',
    marginTop: 'auto',
  },
  footerText: {
    fontSize: 11,
    color: '#6b7280',
    fontStyle: 'normal',
    letterSpacing: 0.3,
    lineHeight: 1.4,
  },
  refundNote: {
    fontSize: 9.5,
    color: '#059669',
    fontStyle: 'italic',
    marginTop: 8,
    fontWeight: 'normal',
    fontFamily: 'Helvetica',
    lineHeight: 1.35,
  },
  violetAccent: {
    color: '#7c3aed',
  },
});

interface InvoicePDFProps {
  data: InvoiceConfig;
}

const InvoicePDF: React.FC<InvoicePDFProps> = ({ data }) => {
  const currencySymbol = data.invoice.currencySymbol || '$';
  const currencyCode = data.invoice.currencyCode || 'AUD';
  const money = (amount: number) =>
    `${currencySymbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const documentTitle = data.invoice.documentTitle || 'TAX INVOICE';
  const titleLines = documentTitle.split(' ');

  return (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.companyInfo}>
            <Text style={[styles.companyName, { fontSize: 18 }]}>{data.issuer.companyName}</Text>
            <Text style={styles.companyDetails}>
              {[data.issuer.abn, data.issuer.acn].filter(Boolean).join(' | ')}
            </Text>
            {data.issuer.businessDescription ? (
              <Text style={styles.companyDetails}>{data.issuer.businessDescription}</Text>
            ) : null}
            {data.issuer.addressLine1 ? (
              <Text style={styles.companyDetailsSecondary}>
                {[data.issuer.addressLine1, data.issuer.addressLine2].filter(Boolean).join(', ')}
              </Text>
            ) : null}
            {data.issuer.contactLine ? (
              <Text style={styles.companyDetailsSecondary}>{data.issuer.contactLine}</Text>
            ) : null}
          </View>
          <View style={styles.invoiceTitle}>
            {titleLines.map((line) => (
              <Text key={line} style={styles.invoiceHeader}>{line}</Text>
            ))}
            <Text style={styles.invoiceDetails}>#{data.invoice.invoiceNumber}</Text>
          </View>
        </View>

        {/* Accent Line */}
        <View style={styles.accentLine} />

        {/* Content */}
        <View style={styles.content}>
          {/* Bill To Section */}
          <View style={styles.billToSection}>
            <View style={styles.billToLeft}>
              <Text style={styles.sectionTitle}>Bill To</Text>
              <Text style={styles.billToText}>
                {data.invoice.billTo.company}{'\n'}
                {data.invoice.billTo.abn || ''}{'\n'}
                {data.invoice.billTo.address || ''}{'\n'}
                Attn: {data.invoice.billTo.attention}
              </Text>
            </View>
            <View style={styles.billToRight}>
              <Text style={styles.sectionTitle}>Invoice Details</Text>
              <Text style={styles.dateInfo}>Date: {data.invoice.date}</Text>
              <Text style={styles.dateInfo}>Due: {data.invoice.dueDate}</Text>
              <Text style={styles.dateInfo}>PO#: {data.invoice.poNumber}</Text>
            </View>
          </View>

          {/* Table */}
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={[styles.tableHeaderText, { flex: 4 }]}>Description</Text>
              <Text style={[styles.tableHeaderText, { flex: 1.2, textAlign: 'right' }]}>Unit Price</Text>
              <Text style={[styles.tableHeaderText, { flex: 0.8, textAlign: 'center' }]}>Qty</Text>
              <Text style={[styles.tableHeaderText, { flex: 1.2, textAlign: 'right' }]}>Amount</Text>
            </View>
            {data.invoice.items.map((item, index) => (
              <View key={index} style={styles.tableRow}>
                <Text style={styles.descriptionCell}>{item.description}</Text>
                <Text style={[styles.priceCell, ...(item.amount === 0 ? [{ color: '#6b7280' }] : [])]}>
                  {money(item.unitPrice)}
                </Text>
                <Text style={styles.quantityCell}>{item.quantity}</Text>
                <Text style={[styles.amountCell, ...(item.amount === 0 ? [{ color: '#059669', fontWeight: 'bold', fontSize: 12, fontFamily: 'Helvetica-Bold' }] : [])]}>
                  {item.amount === 0 ? 'FREE' : money(item.amount)}
                </Text>
              </View>
            ))}
            {data.invoice.subtotal !== undefined && data.invoice.gstAmount !== undefined ? (
              <>
                <View style={[styles.tableRow, { backgroundColor: '#f9fafb', borderBottomWidth: 1 }]}>
                  <Text style={[styles.descriptionCell, { fontWeight: 'normal', fontSize: 11, flex: 6.2, color: '#4b5563', fontFamily: 'Helvetica' }]}>Subtotal</Text>
                  <Text style={[styles.amountCell, { fontWeight: 'bold', fontSize: 11, color: '#1f2937' }]}>{money(data.invoice.subtotal)}</Text>
                </View>
                <View style={[styles.tableRow, { backgroundColor: '#f3f4f6', borderBottomWidth: 1, paddingVertical: 12 }]}>
                  <Text style={[styles.descriptionCell, { fontWeight: 'normal', fontSize: 11, flex: 6.2, color: '#6b7280', fontFamily: 'Helvetica' }]}>Tax / {data.invoice.gst}</Text>
                  <Text style={[styles.amountCell, { fontWeight: 'normal', fontSize: 11, color: '#6b7280' }]}>{money(data.invoice.gstAmount)}</Text>
                </View>
              </>
            ) : (
              <View style={[styles.tableRow, { backgroundColor: '#f3f4f6', borderBottomWidth: 0, paddingVertical: 12 }]}>
                <Text style={[styles.descriptionCell, { fontWeight: 'normal', fontSize: 11, flex: 6.2, color: '#6b7280', fontFamily: 'Helvetica', fontStyle: 'italic' }]}>{data.invoice.gst}</Text>
                <Text style={[styles.amountCell, { fontWeight: 'normal', fontSize: 11, color: '#6b7280' }]}>—</Text>
              </View>
            )}
            {data.invoice.remainingBalance !== undefined ? (
              <View style={[styles.tableRow, { backgroundColor: '#f9fafb', borderBottomWidth: 1, paddingVertical: 12 }]}>
                <Text style={[styles.descriptionCell, { fontWeight: 'normal', fontSize: 11, flex: 6.2, color: '#4b5563', fontFamily: 'Helvetica' }]}>Remaining Balance Due After Delivery</Text>
                <Text style={[styles.amountCell, { fontWeight: 'bold', fontSize: 11, color: '#1f2937' }]}>{money(data.invoice.remainingBalance)}</Text>
              </View>
            ) : null}
            {data.invoice.projectSubtotal !== undefined ? (
              <View style={[styles.tableRow, { backgroundColor: '#f9fafb', borderBottomWidth: 1, paddingVertical: 12 }]}>
                <Text style={[styles.descriptionCell, { fontWeight: 'normal', fontSize: 11, flex: 6.2, color: '#4b5563', fontFamily: 'Helvetica' }]}>Total Project Value (ex GST)</Text>
                <Text style={[styles.amountCell, { fontWeight: 'bold', fontSize: 11, color: '#1f2937' }]}>{money(data.invoice.projectSubtotal)}</Text>
              </View>
            ) : null}
            {data.invoice.projectGstAmount !== undefined ? (
              <View style={[styles.tableRow, { backgroundColor: '#f3f4f6', borderBottomWidth: 1, paddingVertical: 12 }]}>
                <Text style={[styles.descriptionCell, { fontWeight: 'normal', fontSize: 11, flex: 6.2, color: '#6b7280', fontFamily: 'Helvetica' }]}>Project GST (10%)</Text>
                <Text style={[styles.amountCell, { fontWeight: 'normal', fontSize: 11, color: '#6b7280' }]}>{money(data.invoice.projectGstAmount)}</Text>
              </View>
            ) : null}
            {data.invoice.projectTotal !== undefined ? (
              <View style={[styles.tableRow, { backgroundColor: '#f9fafb', borderBottomWidth: 1, paddingVertical: 12 }]}>
                <Text style={[styles.descriptionCell, { fontWeight: 'normal', fontSize: 11, flex: 6.2, color: '#4b5563', fontFamily: 'Helvetica' }]}>Total Project Value (inc GST)</Text>
                <Text style={[styles.amountCell, { fontWeight: 'bold', fontSize: 11, color: '#1f2937' }]}>{money(data.invoice.projectTotal)}</Text>
              </View>
            ) : null}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>{data.invoice.totalLabel || 'Amount Due'}</Text>
              <Text style={styles.totalAmount}>{money(data.invoice.total)}</Text>
            </View>
          </View>

          {/* Payment Section */}
          <View style={styles.paymentSection}>
            <View style={styles.bankDetails}>
              <Text style={styles.sectionTitle}>Bank Details</Text>
              <Text style={styles.bankText}>
                Account: {data.issuer.bankDetails.accountName || data.issuer.companyName}{'\n'}
                {data.issuer.bankDetails.bank}{'\n'}
                BSB: {data.issuer.bankDetails.bsb}{'\n'}
                Account No: {data.issuer.bankDetails.account}
              </Text>
            </View>
            <View style={styles.paymentTerms}>
              <Text style={styles.sectionTitle}>Payment Terms</Text>
              {(data.invoice.paymentTerms || [`Due: ${money(data.invoice.total)} ${currencyCode}`]).map((term, index) => (
                <Text key={index} style={styles.paymentTermsText}>{term}</Text>
              ))}
              <Text style={styles.paymentTermsText}>Reference: {data.invoice.invoiceNumber}</Text>
              {data.issuer.paymentLink ? (
                <Link style={styles.paymentLink} src={data.issuer.paymentLink}>
                  Pay online
                </Link>
              ) : null}
              {data.invoice.projectNote ? (
                <Text style={styles.refundNote}>{data.invoice.projectNote}</Text>
              ) : null}
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>{data.issuer.footerText || 'Thank you for your business'}</Text>
        </View>
      </View>
    </Page>
  </Document>
  );
};

export default InvoicePDF;
