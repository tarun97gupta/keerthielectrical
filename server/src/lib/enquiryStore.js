import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { config } from '../config.js';

const file = path.join(config.storageDir, 'enquiries.json');

// Serialise writes so concurrent submissions never clobber each other.
let queue = Promise.resolve();

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

export function saveEnquiry(data) {
  const enquiry = { id: randomUUID(), createdAt: new Date().toISOString(), ...data };
  const task = queue.then(async () => {
    await fs.mkdir(config.storageDir, { recursive: true });
    const all = await readAll();
    all.push(enquiry);
    await fs.writeFile(file, JSON.stringify(all, null, 2));
    return enquiry;
  });
  queue = task.catch(() => {});
  return task;
}
