import { allMatches } from './matches.repo';
import { getPlayersMetaMap } from '../utils/data-source';
import type { Player } from '~~/shared/types';

let cache: Player[] | null = null;

function enrichWithMeta(player: Player): Player {
  const meta = getPlayersMetaMap().get(player.id);
  if (!meta) return player;
  return { ...player, skillLevel: meta.skillLevel, faceitElo: meta.faceitElo };
}

function loadAll(): Player[] {
  if (cache) return cache;
  const byId = new Map<string, Player>();
  for (const m of allMatches()) {
    for (const side of [m.team1, m.team2]) {
      for (const p of side.roster) {
        if (!byId.has(p.id) || (!byId.get(p.id)!.avatar && p.avatar)) {
          byId.set(p.id, p);
        }
      }
    }
  }
  cache = [...byId.values()]
    .map(enrichWithMeta)
    .sort((a, b) => a.nickname.localeCompare(b.nickname));
  return cache;
}

export function findPlayers(): Player[] {
  return loadAll();
}

export function findPlayerById(id: string): Player | null {
  return loadAll().find(p => p.id === id) ?? null;
}
