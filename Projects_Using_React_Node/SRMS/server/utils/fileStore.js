import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');

async function ensure(file){
  try {
    await fs.access(path.join(DATA_DIR, file));
  } catch {
    await fs.writeFile(path.join(DATA_DIR, file), '[]', 'utf-8');
  }
}

export async function readJSON(file){
  await ensure(file);
  const full = path.join(DATA_DIR, file);
  const text = await fs.readFile(full, 'utf-8');
  try { return JSON.parse(text || '[]'); } catch { return []; }
}

export async function writeJSON(file, data){
  const full = path.join(DATA_DIR, file);
  await fs.writeFile(full, JSON.stringify(data, null, 2), 'utf-8');
}

export const files = {
  students: 'students.json',
  courses: 'courses.json',
  enrollments: 'enrollments.json',
  resources: 'resources.json',
  users: 'users.json'
};
