import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Listr } from 'listr2';

const __dirname = dirname(fileURLToPath(import.meta.url));
const IDS_PATH = resolve(__dirname, '../shared/data/player_ids.json');
const OUTPUT_PATH = resolve(__dirname, '../shared/data/players.json');

const FACEIT_API_KEY = process.env.NUXT_FACEIT_API_KEY;
const DELAY_MS = 300;

if (!FACEIT_API_KEY) {
  console.error('NUXT_FACEIT_API_KEY is not set');
  process.exit(1);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function mapPlayer(raw) {
  const cs2 = raw.games?.cs2 ?? {};
  return {
    player_id: raw.player_id,
    nickname: raw.nickname,
    avatar: raw.avatar ?? '',
    country: raw.country ?? '',
    faceit_url: raw.faceit_url ?? '',
    skill_level: cs2.skill_level ?? null,
    faceit_elo: cs2.faceit_elo ?? null,
  };
}

const ctx = {
  ids: [],
  players: [],
  failed: [],
};

const tasks = new Listr([
  {
    title: 'Read player_ids.json',
    task: async (_, task) => {
      const raw = await readFile(IDS_PATH, 'utf-8');
      ctx.ids = JSON.parse(raw);
      task.title = `Read player_ids.json — ${ctx.ids.length} IDs`;
    },
  },
  {
    title: 'Fetch players from FACEIT API',
    task: async (_, task) => {
      for (let i = 0; i < ctx.ids.length; i++) {
        const id = ctx.ids[i];
        task.title = `Fetching player ${i + 1}/${ctx.ids.length} — ${id}`;

        try {
          const res = await fetch(`https://open.faceit.com/data/v4/players/${id}`, {
            headers: { Authorization: `Bearer ${FACEIT_API_KEY}` },
          });

          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }

          const data = await res.json();
          ctx.players.push(mapPlayer(data));
        } catch {
          ctx.failed.push(id);
        }

        if (i < ctx.ids.length - 1) {
          await sleep(DELAY_MS);
        }
      }

      task.title = `Fetched players — ${ctx.players.length} ok, ${ctx.failed.length} failed`;
    },
  },
  {
    title: 'Deduplicate results',
    task: (_, task) => {
      const seen = new Set();
      const before = ctx.players.length;
      ctx.players = ctx.players.filter(p => {
        if (seen.has(p.player_id)) return false;
        seen.add(p.player_id);
        return true;
      });
      const removed = before - ctx.players.length;
      task.title =
        removed > 0
          ? `Deduplicate results — removed ${removed} duplicate(s)`
          : 'Deduplicate results — no duplicates found';
    },
  },
  {
    title: 'Write players.json',
    task: async (_, task) => {
      await writeFile(OUTPUT_PATH, JSON.stringify(ctx.players, null, 2));
      task.title = `Write players.json — ${ctx.players.length} players saved`;
    },
  },
  {
    title: 'Summary',
    task: (_, task) => {
      if (ctx.failed.length > 0) {
        task.title = `Summary — ${ctx.players.length} ok, ${ctx.failed.length} failed`;
        console.warn('\nFailed IDs:', JSON.stringify(ctx.failed, null, 2));
      } else {
        task.title = `Summary — all ${ctx.players.length} players fetched successfully`;
      }
    },
  },
]);

await tasks.run();
