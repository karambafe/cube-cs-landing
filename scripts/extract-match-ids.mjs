import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Listr } from 'listr2';

const __dirname = dirname(fileURLToPath(import.meta.url));
const MATCHES_PATH = resolve(__dirname, '../shared/data/matches.json');
const OUTPUT_PATH = resolve(__dirname, '../shared/data/match_ids.json');

const ctx = {};

const tasks = new Listr([
  {
    title: 'Read matches.json',
    task: async () => {
      const raw = await readFile(MATCHES_PATH, 'utf-8');
      ctx.matches = JSON.parse(raw);
    },
  },
  {
    title: 'Extract match_id values',
    task: () => {
      const ids = new Set();
      for (const match of ctx.matches) {
        if (match.match_id) ids.add(match.match_id);
      }
      ctx.matchIds = [...ids];
    },
  },
  {
    title: 'Write match_ids.json',
    task: async (_, task) => {
      await writeFile(OUTPUT_PATH, JSON.stringify(ctx.matchIds, null, 2));
      task.title = `Write match_ids.json — ${ctx.matchIds.length} unique IDs`;
    },
  },
]);

await tasks.run();
