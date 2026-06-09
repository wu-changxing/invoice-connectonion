# invoice-connectonion

Generate invoice PDFs from local JSON config files.

## Install

```bash
npm install -g invoice-connectonion
```

## Quick start

1. Copy the example config:

```bash
cp examples/invoice.config.example.json invoice.config.local.json
cp .env.example .env.local
```

2. Edit `invoice.config.local.json` with your private issuer and invoice data.

3. Generate a PDF into the current directory:

```bash
invoice-pdf
```

You can also choose the output filename:

```bash
invoice-pdf my-invoice.pdf
```

## Config

The CLI reads `.env.local` and `.env` from the directory where you run the command.

Supported variable:

```bash
INVOICE_CONFIG_FILE=./invoice.config.local.json
```

If `INVOICE_CONFIG_FILE` is not set, the CLI looks for:

1. `./invoice.config.local.json`
2. `./invoice.config.json`
3. the bundled example config

## Local app

Preview the invoice in the browser:

```bash
npm run dev
```

Download route:

```text
/api/invoice.pdf
```

## Verification

Before publish, run the full check:

```bash
npm run verify:release
```

This does two things:

1. Builds the Next.js app.
2. Generates fixture PDFs and verifies extracted text from each one.

There is also a daily GitHub Actions workflow in `.github/workflows/verify.yml`.

## Publish

You can publish directly from GitHub Actions instead of publishing from your local machine.

1. Add an `NPM_TOKEN` repository secret with publish access to npm.
2. Push a tag like `v0.1.0`, or trigger `.github/workflows/publish.yml` manually.
3. The workflow will run `npm run verify:release` before `npm publish --access public`.

If you want to publish from your machine instead:

```bash
npm publish --access public
```

For scoped packages, npm requires `--access public` on first publish.
