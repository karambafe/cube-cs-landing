import matchesJson from '~~/shared/data/matches.json';
import teamsJson from '~~/shared/data/internal_teams.json';
import tournamentJson from '~~/shared/data/tournament.json';
import playersJson from '~~/shared/data/players.json';
import type { RawMatch } from '~~/shared/types/raw-faceit';
import type { InternalTeamRaw, TournamentInfo } from '~~/shared/types';

interface PlayerMeta {
  skillLevel: number;
  faceitElo: number;
}

let playersMetaCache: Map<string, PlayerMeta> | null = null;

export function getRawMatches(): RawMatch[] {
  return matchesJson as unknown as RawMatch[];
}

export function getInternalTeams(): InternalTeamRaw[] {
  return teamsJson as InternalTeamRaw[];
}

export function getTournamentInfo(): TournamentInfo {
  return tournamentJson as TournamentInfo;
}

export function getPlayersMetaMap(): Map<string, PlayerMeta> {
  if (playersMetaCache) return playersMetaCache;
  const map = new Map<string, PlayerMeta>();
  for (const p of playersJson as Array<{
    player_id: string;
    skill_level: number;
    faceit_elo: number;
  }>) {
    map.set(p.player_id, { skillLevel: p.skill_level, faceitElo: p.faceit_elo });
  }
  playersMetaCache = map;
  return map;
}
