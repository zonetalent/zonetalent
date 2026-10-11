import fs from 'fs';
import path from 'path';
import { ALL_DEFAULT_OFFRES } from '../src/lib/dataService';

try {
  const jsonDir = path.join(process.cwd(), 'public', 'data');
  if (!fs.existsSync(jsonDir)) {
    fs.mkdirSync(jsonDir, { recursive: true });
  }

  const jsonPath = path.join(jsonDir, 'offres.json');
  fs.writeFileSync(jsonPath, JSON.stringify(ALL_DEFAULT_OFFRES, null, 2), 'utf8');
  console.log(`[Sync] Successfully updated public/data/offres.json with ${ALL_DEFAULT_OFFRES.length} offers!`);
} catch (error) {
  console.error("[Sync] Error running update-offres-json script:", error);
  process.exit(1);
}
