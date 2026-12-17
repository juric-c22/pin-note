import fs from 'fs/promises';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
const seedFile = path.join(dataDir, 'notes.seed.json');
const dataFile = path.join(dataDir, 'notes.json');

// Beim ersten Start wird der Datenbestand aus den Seed-Daten angelegt.
// Danach bleibt notes.json erhalten (persistente Speicherung).
async function load() {
  try {
    return JSON.parse(await fs.readFile(dataFile, 'utf8'));
  } catch {
    const seed = await fs.readFile(seedFile, 'utf8');
    await fs.writeFile(dataFile, seed);
    return JSON.parse(seed);
  }
}

let notes = await load();

const byNewest = (a, b) => b.updatedAt.localeCompare(a.updatedAt);

const getNotes = async () => [...notes].sort(byNewest);
const getNote = async (id) => notes.find((note) => note.id === id);

export { getNotes, getNote, notes };
