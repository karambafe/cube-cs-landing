import { getRawMatches, getInternalTeams, getMapsInfoMap } from '../utils/data-source';
import { mapRawMatch, toMatchListItem } from '../utils/mappers';
import type { Match, MatchListItem, MatchStage, MatchSubStage } from '~~/shared/types';

let cache: Match[] | null = null;

function loadAll(): Match[] {
  if (cache) return cache;
  const internalTeams = getInternalTeams();
  const mapsInfoMap = getMapsInfoMap();
  cache = getRawMatches()
    .map(raw => mapRawMatch(raw, internalTeams, mapsInfoMap))
    .sort((a, b) => a.finishedAt.localeCompare(b.finishedAt));
  return cache;
}

export interface MatchFilter {
  stage?: MatchStage;
  subStage?: MatchSubStage;
  teamId?: string;
  playerId?: string;
}

export function findMatches(filter: MatchFilter = {}): MatchListItem[] {
  return loadAll()
    .filter(m => {
      if (filter.stage && m.stage !== filter.stage) return false;
      if (filter.subStage && m.subStage !== filter.subStage) return false;
      if (
        filter.teamId &&
        m.team1.internalTeamId !== filter.teamId &&
        m.team2.internalTeamId !== filter.teamId
      )
        return false;
      if (filter.playerId) {
        const inTeam1 = m.team1.roster.some(p => p.id === filter.playerId);
        const inTeam2 = m.team2.roster.some(p => p.id === filter.playerId);
        if (!inTeam1 && !inTeam2) return false;
      }
      return true;
    })
    .map(toMatchListItem);
}

export function findMatchById(id: string): Match | null {
  return loadAll().find(m => m.id === id) ?? null;
}

export function allMatches(): Match[] {
  return loadAll();
}
