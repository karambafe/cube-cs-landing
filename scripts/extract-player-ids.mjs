import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Listr } from 'listr2';

const __dirname = dirname(fileURLToPath(import.meta.url));
const MATCHES_PATH = resolve(__dirname, '../shared/data/matches.json');
const OUTPUT_PATH = resolve(__dirname, '../shared/data/player_ids.json');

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
    title: 'Extract player_id values',
    task: () => {
      const ids = new Set();
      for (const match of ctx.matches) {
        for (const faction of Object.values(match.teams)) {
          for (const player of faction.roster) {
            if (player.player_id) ids.add(player.player_id);
          }
        }
      }
      ctx.playerIds = [...ids];
    },
  },
  {
    title: 'Write player_ids.json',
    task: async (_, task) => {
      await writeFile(OUTPUT_PATH, JSON.stringify(ctx.playerIds, null, 2));
      task.title = `Write player_ids.json — ${ctx.playerIds.length} unique IDs`;
    },
  },
]);

await tasks.run();
