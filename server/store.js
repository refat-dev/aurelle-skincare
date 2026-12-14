/**
 * JSON-file persistence with a write queue so concurrent requests
 * never interleave. Replace with a real database when you scale.
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const FILE = path.resolve(process.env.DATA_FILE || "./server/data/store.json");
const EMPTY = { users: [], orders: [], newsletter: [], messages: [] };
let queue = Promise.resolve();

export async function read() {
  try { return { ...EMPTY, ...JSON.parse(await fs.readFile(FILE, "utf8")) }; }
  catch { return structuredClone(EMPTY); }
}

export function mutate(fn) {
  const run = queue.then(async () => {
    const db = await read();
    const out = await fn(db);
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(db, null, 2));
    return out;
  });
  queue = run.catch(() => {});
  return run;
}
