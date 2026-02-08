import fs from 'fs';
import path from 'path';

const env = process.env.TEST_ENV || 'sit';

const configPath = path.join(__dirname, 'config', `${env}.json`);

if (!fs.existsSync(configPath)) {
  throw new Error(`❌ Config file not found for environment: ${env}`);
}

export const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
