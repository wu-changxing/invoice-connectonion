import React from 'react';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { renderToFile } from '@react-pdf/renderer';
import InvoicePDF from '../src/components/InvoicePDF';
import type { InvoiceConfig } from '../src/lib/invoice-schema';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixturesDir = path.resolve(__dirname, '../tests/fixtures');
const outputDir = path.resolve(__dirname, '../.tmp/pdf-fixtures');
const execFileAsync = promisify(execFile);

type FixtureExpectation = {
  file: string;
  pages: number;
  expectedText: string[];
};

const expectations: FixtureExpectation[] = [
  {
    file: 'basic-gst.json',
    pages: 1,
    expectedText: [
      'EXAMPLE STUDIO PTY LTD',
      'INV-BASIC-0001',
      'Basic Client Pty Ltd',
      'AMOUNT DUE (INC GST)',
      '$200.00',
    ],
  },
  {
    file: 'no-gst.json',
    pages: 1,
    expectedText: [
      'SOLE MAKER',
      'INV-NOGST-0001',
      'No GST Client',
      'GST (not registered)',
      '$300.00',
    ],
  },
  {
    file: 'project-balance.json',
    pages: 1,
    expectedText: [
      'DELIVERY LAB PTY LTD',
      'INV-PROJECT-0001',
      'Remaining Balance Due After Delivery',
      'Project GST (10%)',
      'Refundable before kickoff',
    ],
  },
];

async function extractText(pdfPath: string) {
  const txtPath = pdfPath.replace(/\.pdf$/, '.txt');
  await execFileAsync('gs', ['-q', '-sDEVICE=txtwrite', '-o', txtPath, pdfPath]);
  const text = (await fs.readFile(txtPath, 'utf8')).replace(/\s+/g, ' ').trim();
  const pageCount = (await execFileAsync('gs', ['-q', '-o', '-', '-sDEVICE=bbox', pdfPath], { encoding: 'utf8' })).stderr
    .split('\n')
    .filter((line) => line.includes('HiResBoundingBox')).length;

  return {
    pageCount,
    text,
  };
}

async function main() {
  await fs.mkdir(outputDir, { recursive: true });

  for (const expectation of expectations) {
    const fixturePath = path.join(fixturesDir, expectation.file);
    const outputPath = path.join(outputDir, expectation.file.replace('.json', '.pdf'));
    const config = JSON.parse(await fs.readFile(fixturePath, 'utf8')) as InvoiceConfig;

    await renderToFile(<InvoicePDF data={config} />, outputPath);

    const result = await extractText(outputPath);
    assert.equal(result.pageCount, expectation.pages, `${expectation.file} page count mismatch`);

    for (const fragment of expectation.expectedText) {
      assert.ok(
        result.text.includes(fragment),
        `${expectation.file} missing text fragment: ${fragment}`
      );
    }
  }

  console.log(`Verified ${expectations.length} fixture PDFs.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
