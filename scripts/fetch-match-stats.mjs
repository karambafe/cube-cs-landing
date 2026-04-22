import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Listr } from 'listr2';

const __dirname = dirname(fileURLToPath(import.meta.url));
const IDS_PATH = resolve(__dirname, '../shared/data/match_ids.json');
const OUTPUT_PATH = resolve(__dirname, '../shared/data/match_stats.json');

const FACEIT_API_KEY = process.env.NUXT_FACEIT_API_KEY;
const DELAY_MS = 300;

if (!FACEIT_API_KEY) {
  console.error('NUXT_FACEIT_API_KEY is not set');
  process.exit(1);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const ctx = {
  ids: [],
  stats: [],
  failed: [],
};

const tasks = new Listr([
  {
    title: 'Read match_ids.json',
    task: async (_, task) => {
      const raw = await readFile(IDS_PATH, 'utf-8');
      ctx.ids = JSON.parse(raw);
      task.title = `Read match_ids.json — ${ctx.ids.length} IDs`;
    },
  },
  {
    title: 'Fetch match stats from FACEIT API',
    task: async (_, task) => {
      for (let i = 0; i < ctx.ids.length; i++) {
        const id = ctx.ids[i];
        task.title = `Fetching match ${i + 1}/${ctx.ids.length} — ${id}`;

        try {
          const res = await fetch(`https://open.faceit.com/data/v4/matches/${id}/stats`, {
            headers: { Authorization: `Bearer ${FACEIT_API_KEY}` },
          });

          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }

          const data = await res.json();
          ctx.stats.push({ match_id: id, ...data });
        } catch {
          ctx.failed.push(id);
        }

        if (i < ctx.ids.length - 1) {
          await sleep(DELAY_MS);
        }
      }

      task.title = `Fetched match stats — ${ctx.stats.length} ok, ${ctx.failed.length} failed`;
    },
  },
  {
    title: 'Write match_stats.json',
    task: async (_, task) => {
      await writeFile(OUTPUT_PATH, JSON.stringify(ctx.stats, null, 2));
      task.title = `Write match_stats.json — ${ctx.stats.length} entries saved`;
    },
  },
  {
    title: 'Summary',
    task: (_, task) => {
      if (ctx.failed.length > 0) {
        task.title = `Summary — ${ctx.stats.length} ok, ${ctx.failed.length} failed`;
        console.warn('\nFailed IDs:', JSON.stringify(ctx.failed, null, 2));
      } else {
        task.title = `Summary — all ${ctx.stats.length} matches fetched successfully`;
      }
    },
  },
]);

await tasks.run();
