// Setzt den Datenbestand auf die Seed-Daten zurück: npm run reset-data
import fs from 'fs/promises';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
await fs.copyFile(path.join(dataDir, 'notes.seed.json'), path.join(dataDir, 'notes.json'));
console.log('data/notes.json wurde auf die Seed-Daten zurückgesetzt.');
