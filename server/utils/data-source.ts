import matchesJson from '~~/shared/data/matches.json';
import teamsJson from '~~/shared/data/internal_teams.json';
import tournamentJson from '~~/shared/data/tournament.json';
import playersJson from '~~/shared/data/players.json';
import mapsJson from '~~/shared/data/maps.json';
import matchStatsJson from '~~/shared/data/match_stats.json';
import type { RawMatch, RawMapInfo } from '~~/shared/types/raw-faceit';
import type { InternalTeamRaw, TournamentInfo } from '~~/shared/types';

export interface RawMatchStatsEntry {
  match_id: string;
  rounds: RawMatchStatsRound[];
}

export interface RawMatchStatsRound {
  match_id: string;
  match_round: string;
  round_stats: {
    Map: string;
    Rounds: string;
    Score: string;
    Winner: string;
  };
  teams: RawMatchStatsTeam[];
}

export interface RawMatchStatsTeam {
  team_id: string;
  players: RawMatchStatsPlayer[];
}

export interface RawMatchStatsPlayer {
  player_id: string;
  nickname: string;
  player_stats: Record<string, string>;
}

interface PlayerMeta {
  skillLevel: number;
  faceitElo: number;
}

let playersMetaCache: Map<string, PlayerMeta> | null = null;
let mapsInfoCache: Map<string, RawMapInfo> | null = null;

export function getRawMatches(): RawMatch[] {
  return matchesJson as unknown as RawMatch[];
}

export function getInternalTeams(): InternalTeamRaw[] {
  return teamsJson as InternalTeamRaw[];
}

export function getTournamentInfo(): TournamentInfo {
  return tournamentJson as TournamentInfo;
}

export function getMapsInfoMap(): Map<string, RawMapInfo> {
  if (mapsInfoCache) return mapsInfoCache;
  const map = new Map<string, RawMapInfo>();
  for (const m of mapsJson as RawMapInfo[]) {
    map.set(m.game_map_id, m);
  }
  mapsInfoCache = map;
  return map;
}

export function getRawMatchStats(): RawMatchStatsEntry[] {
  return matchStatsJson as unknown as RawMatchStatsEntry[];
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
