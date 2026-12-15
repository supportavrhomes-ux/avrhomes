import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

const isBundledServer = Boolean(
  (globalThis as { __AVR_PRODUCTION_BUNDLE__?: boolean }).__AVR_PRODUCTION_BUNDLE__,
);

if (isBundledServer && typeof __dirname === 'string' && process.cwd() !== __dirname) {
  process.chdir(__dirname);
}

const envPath = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
} else {
  dotenv.config();
}
