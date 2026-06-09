import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { config as loadDotenv } from 'dotenv';
import type { InvoiceConfig } from './invoice-schema';

const moduleDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(moduleDir, '../..');
const bundledExamplePath = path.join(repoRoot, 'examples', 'invoice.config.example.json');

export const exampleInvoiceConfig: InvoiceConfig = JSON.parse(
  fs.readFileSync(bundledExamplePath, 'utf8')
) as InvoiceConfig;

function resolveConfigPath(cwd: string, env: NodeJS.ProcessEnv) {
  const configuredPath = env.INVOICE_CONFIG_FILE;

  if (configuredPath) {
    return path.resolve(cwd, configuredPath);
  }

  const localCandidates = [
    path.join(cwd, 'invoice.config.local.json'),
    path.join(cwd, 'invoice.config.json'),
  ];

  for (const candidate of localCandidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  return bundledExamplePath;
}

export function loadInvoiceConfig(cwd = process.cwd(), env = process.env): InvoiceConfig {
  loadDotenv({ path: path.join(cwd, '.env.local'), override: false, quiet: true });
  loadDotenv({ path: path.join(cwd, '.env'), override: false, quiet: true });

  const configPath = resolveConfigPath(cwd, env);
  const fileContents = fs.readFileSync(configPath, 'utf8');
  return JSON.parse(fileContents) as InvoiceConfig;
}
