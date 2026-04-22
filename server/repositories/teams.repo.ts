import { getInternalTeams, getPlayersMetaMap } from '../utils/data-source';
import { allMatches } from './matches.repo';
import type { Team, Player, InternalTeamRaw, Match, TeamSide } from '~~/shared/types';

const TEAM_AVATAR_FALLBACK = '/teams/fallback.svg';

let cache: Team[] | null = null;

function pickAvatar(raw: InternalTeamRaw, matches: Match[]): string {
  if (raw.avatar_url) return raw.avatar_url;
  for (let i = matches.length - 1; i >= 0; i--) {
    const m = matches[i]!;
    const side =
      m.team1.internalTeamId === raw.team_id
        ? m.team1
        : m.team2.internalTeamId === raw.team_id
          ? m.team2
          : null;
    if (!side) continue;
    const leader = side.roster.find(p => p.id === raw.leader_id);
    if (leader?.avatar) return leader.avatar;
    const first = side.roster.find(p => !!p.avatar);
    if (first?.avatar) return first.avatar;
  }
  return TEAM_AVATAR_FALLBACK;
}

function aggregateRoster(teamId: string, matches: Match[]): Player[] {
  const byId = new Map<string, Player>();
  for (const m of matches) {
    const side =
      m.team1.internalTeamId === teamId
        ? m.team1
        : m.team2.internalTeamId === teamId
          ? m.team2
          : null;
    if (!side) continue;
    for (const p of side.roster) {
      if (!byId.has(p.id) || (!byId.get(p.id)!.avatar && p.avatar)) {
        byId.set(p.id, p);
      }
    }
  }
  const meta = getPlayersMetaMap();
  return [...byId.values()]
    .map(p => {
      const m = meta.get(p.id);
      return m ? { ...p, skillLevel: m.skillLevel, faceitElo: m.faceitElo } : p;
    })
    .sort((a, b) => b.faceitElo - a.faceitElo);
}

function computeRecord(
  teamId: string,
  matches: Match[],
): { played: number; wins: number; losses: number } {
  let played = 0;
  let wins = 0;
  let losses = 0;
  for (const m of matches) {
    if (m.status !== 'FINISHED') continue;
    const side: TeamSide | null =
      m.team1.internalTeamId === teamId
        ? 'team1'
        : m.team2.internalTeamId === teamId
          ? 'team2'
          : null;
    if (!side) continue;
    played += 1;
    if (m.winner === side) wins += 1;
    else if (m.winner) losses += 1;
  }
  return { played, wins, losses };
}

function resultSortKey(result: string): number {
  return parseInt(result.split('-')[0] ?? '999') || 999;
}

function buildTeam(raw: InternalTeamRaw, matches: Match[]): Team {
  const roster = aggregateRoster(raw.team_id, matches);
  const record = computeRecord(raw.team_id, matches);
  return {
    id: raw.team_id,
    name: raw.name,
    leaderId: raw.leader_id,
    avatar: pickAvatar(raw, matches),
    roster,
    matchesPlayed: record.played,
    wins: record.wins,
    losses: record.losses,
    result: raw.result ?? '',
  };
}

function loadAll(): Team[] {
  if (cache) return cache;
  const rawTeams = getInternalTeams();
  const matches = allMatches();
  cache = rawTeams
    .map(raw => buildTeam(raw, matches))
    .sort((a, b) => resultSortKey(a.result) - resultSortKey(b.result));
  return cache;
}

export function findTeams(): Team[] {
  return loadAll();
}

export function findTeamById(id: string): Team | null {
  return loadAll().find(t => t.id === id) ?? null;
}
