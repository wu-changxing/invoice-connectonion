---
name: generate-invoice
description: Generate and validate branded invoice PDFs with the invoice-connectonion project. Use when the user asks to create, issue, draft, regenerate, or update an invoice, tax invoice, subscription invoice, deposit invoice, or project-balance invoice from customer details, contracts, or local files, including AUD and foreign-currency invoices.
---

# Generate Invoice

Create a customer-specific JSON configuration, render the branded PDF with the
repository's existing engine, and verify the final artifact before delivery.

## Workflow

1. Inspect the user's source files and existing repository profiles/configs.
   Extract only invoicing-relevant customer data; do not repeat unrelated
   personal identifiers found in contracts.
2. Establish the invoice facts:
   - legal customer name and billing address
   - service or subscription period
   - invoice date, due date, and invoice number
   - amount and currency
   - GST/tax treatment and payment instructions
3. Ask only for facts that cannot be safely inferred. Default to a seven-day
   payment term when the user provides no term. Never invent an amount,
   currency, customer, or tax treatment.
4. Read [references/invoice-fields.md](references/invoice-fields.md) before
   creating a new config or changing tax/currency behavior.
5. Copy the structure of the closest existing `invoice.config.*.json` file.
   Create a clearly named customer config in the repository root. Preserve the
   issuer and bank details from an existing private profile or previously
   approved config. Ask for them if no private source exists.
6. For non-AUD invoices, set `currencyCode` and `currencySymbol`. For an
   invoice that is not charging GST, set `documentTitle` to `INVOICE`, omit
   `subtotal` and `gstAmount`, and state the agreed tax treatment in `gst`.
   Do not present tax judgment as legal or accounting advice.
7. Generate and verify:

   ```bash
   .agents/skills/generate-invoice/scripts/generate-and-verify.sh \
     invoice.config.customer.json \
     Invoice_NUMBER_Customer.pdf
   ```

8. Render the PDF to an image and visually inspect it at full size. Confirm:
   - exactly one page unless the content requires more
   - customer, service period, dates, currency, and totals are correct
   - no clipping, overlap, unintended wrapping, or missing currency glyphs
   - the title is `TAX INVOICE` only when appropriate
9. If code was changed, run `npm run test:fixtures`.
10. Return only the final PDF unless the user requests the JSON or QA files.
    Treat customer configs, bank details, and generated invoices as private;
    never stage or push them to a remote repository without explicit approval.

## Update an Existing Invoice

Edit the existing customer config rather than creating a duplicate. Preserve
the original invoice number unless the user asks for a new invoice or the
service period changes. Regenerate the PDF and repeat all verification steps.

## Guardrails

- Treat invoices as financial records. Do not guess tax applicability, exchange
  rates, legal entity names, or payment status.
- State assumptions explicitly in the invoice notes when the user approves
  them.
- Never include identity numbers or confidential contract terms unless needed
  for billing and explicitly requested.
- Do not send or publish an invoice unless the user separately asks for that
  external action.
