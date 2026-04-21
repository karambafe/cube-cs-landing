import { allMatches } from './matches.repo'
import type { Player } from '~~/shared/types'

let cache: Player[] | null = null

function loadAll(): Player[] {
  if (cache) return cache
  const byId = new Map<string, Player>()
  for (const m of allMatches()) {
    for (const side of [m.team1, m.team2]) {
      for (const p of side.roster) {
        if (!byId.has(p.id) || (!byId.get(p.id)!.avatar && p.avatar)) {
          byId.set(p.id, p)
        }
      }
    }
  }
  cache = [...byId.values()].sort((a, b) => a.nickname.localeCompare(b.nickname))
  return cache
}

export function findPlayers(): Player[] {
  return loadAll()
}

export function findPlayerById(id: string): Player | null {
  return loadAll().find(p => p.id === id) ?? null
}
