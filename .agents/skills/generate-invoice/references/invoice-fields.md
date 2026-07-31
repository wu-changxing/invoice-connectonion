# Invoice configuration fields

Use `src/lib/invoice-schema.ts` as the source of truth. The notes below capture
the decisions that are easy to get wrong.

## Issuer

Copy issuer identity, contact, and bank details from an existing private issuer
profile or a previously approved invoice config. Do not alter bank details from
information found in a customer document. Do not commit private profiles.

Use these public ConnectOnion billing contact details unless the user supplies
an approved replacement:

- Email: `account@openonion.ai`
- Website: `https://openonion.ai`

## Invoice identity

- `invoiceNumber`: unique, stable identifier such as `CO-YYYYMMDD-NNN`.
- `documentTitle`: `TAX INVOICE` when charging/reporting GST; otherwise
  `INVOICE`.
- `date`: issue date in `D Mon YYYY` format.
- `dueDate`: agreed due date; default to seven calendar days after issue.
- `poNumber`: customer PO when supplied, otherwise a concise project-period
  reference.

## Customer

- `billTo.company`: legal customer name. Use an agreed English legal name or a
  faithful transliteration if the PDF font does not support the original
  script.
- `billTo.address`: registered or designated billing address.
- `billTo.attention`: billing contact or `Accounts Payable`.
- `billTo.abn`: include only when applicable.

## Currency and amounts

- `currencyCode`: ISO 4217 code such as `AUD`, `CNY`, or `USD`.
- `currencySymbol`: visible symbol such as `$` or `¥`.
- `items[].unitPrice * items[].quantity` must equal `items[].amount`.
- `total` must equal the amount currently due.
- For a simple no-GST invoice, omit `subtotal` and `gstAmount`.
- For a GST invoice, ensure `subtotal + gstAmount = total`.
- Put the currency code in `totalLabel` or payment terms so symbols such as `$`
  cannot be misread.

## Tax

Tax treatment is a user/accountant-provided fact. If it is unknown, ask. Do not
infer GST-free export treatment solely from a foreign customer address.

## Subscription wording

Include the product/project, billing cadence, and covered month, for example:

`FDE Monthly Subscription - July 2026`

The payment terms should repeat the amount, currency, due period, subscription
period, and supplied tax note.
