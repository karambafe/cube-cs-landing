import { formatMapName } from './maps';
import type {
  Match,
  MatchTeam,
  MatchListItem,
  MapResult,
  Player,
  InternalTeamRaw,
  TeamSide,
} from '~~/shared/types';
import type { RawFaction, RawMatch, RawMapInfo, RawPlayer } from '~~/shared/types/raw-faceit';

const TEAM_AVATAR_FALLBACK = '/teams/fallback.svg';

function mapRawPlayer(raw: RawPlayer, internalTeamId: string): Player {
  return {
    id: raw.player_id,
    nickname: raw.nickname,
    avatar: raw.avatar,
    gamePlayerId: raw.game_player_id,
    gamePlayerName: raw.game_player_name,
    skillLevel: raw.game_skill_level,
    faceitElo: 0,
    internalTeamId,
  };
}

function resolveTeamName(
  internalTeamId: string,
  internalTeams: InternalTeamRaw[],
  fallback: string,
): string {
  const team = internalTeams.find(t => t.team_id === internalTeamId);
  return team?.name ?? fallback;
}

function mapFaction(faction: RawFaction, internalTeams: InternalTeamRaw[]): MatchTeam {
  const roster = faction.roster.map(p => mapRawPlayer(p, faction.internal_team_id));
  const internalTeam = internalTeams.find(t => t.team_id === faction.internal_team_id);
  const leaderId = internalTeam?.leader_id;
  const leaderPlayer = leaderId ? roster.find(p => p.id === leaderId) : undefined;
  const avatar =
    internalTeam?.avatar_url ||
    leaderPlayer?.avatar ||
    roster.find(p => !!p.avatar)?.avatar ||
    faction.avatar ||
    TEAM_AVATAR_FALLBACK;

  return {
    internalTeamId: faction.internal_team_id,
    factionId: faction.faction_id,
    name: resolveTeamName(faction.internal_team_id, internalTeams, faction.name),
    avatar,
    roster,
  };
}

function mapMaps(raw: RawMatch, mapsInfoMap: Map<string, RawMapInfo>): MapResult[] {
  const picks = raw.voting?.map?.pick ?? [];
  return raw.detailed_results.map((detail, i) => {
    const mapId = picks[i] ?? 'unknown';
    const mapInfo = mapsInfoMap.get(mapId);
    const team1Score = detail.factions.faction1.score;
    const team2Score = detail.factions.faction2.score;
    const winner: TeamSide = detail.winner === 'faction1' ? 'team1' : 'team2';
    return {
      map: mapId,
      mapName: mapInfo?.name ?? formatMapName(mapId),
      imageSm: mapInfo?.image_sm ?? '',
      imageLg: mapInfo?.image_lg ?? '',
      team1Score,
      team2Score,
      winner,
      pickedBy: null,
    };
  });
}

function mapWinner(raw: RawMatch): TeamSide | null {
  if (raw.results.winner === 'faction1') return 'team1';
  if (raw.results.winner === 'faction2') return 'team2';
  return null;
}

function mapScore(raw: RawMatch): { team1: number; team2: number } {
  if (raw.best_of === 1) {
    return {
      team1: raw.results.score.faction1 ?? 0,
      team2: raw.results.score.faction2 ?? 0,
    };
  }
  let team1 = 0;
  let team2 = 0;
  for (const d of raw.detailed_results) {
    if (d.winner === 'faction1') team1 += 1;
    else if (d.winner === 'faction2') team2 += 1;
  }
  return { team1, team2 };
}

export function mapRawMatch(
  raw: RawMatch,
  internalTeams: InternalTeamRaw[],
  mapsInfoMap: Map<string, RawMapInfo>,
): Match {
  return {
    id: raw.match_id,
    stage: raw.stage,
    subStage: raw.sub_stage,
    bestOf: raw.best_of,
    status: raw.status,
    team1: mapFaction(raw.teams.faction1, internalTeams),
    team2: mapFaction(raw.teams.faction2, internalTeams),
    score: mapScore(raw),
    winner: mapWinner(raw),
    maps: mapMaps(raw, mapsInfoMap),
    startedAt: new Date(raw.started_at * 1000).toISOString(),
    finishedAt: new Date(raw.finished_at * 1000).toISOString(),
    faceitUrl: (raw.faceit_url ?? '').replace('{lang}', 'en'),
    demoUrls: raw.demo_url ?? [],
  };
}

export function toMatchListItem(match: Match): MatchListItem {
  return {
    id: match.id,
    stage: match.stage,
    subStage: match.subStage,
    bestOf: match.bestOf,
    status: match.status,
    team1: {
      internalTeamId: match.team1.internalTeamId,
      name: match.team1.name,
      avatar: match.team1.avatar,
    },
    team2: {
      internalTeamId: match.team2.internalTeamId,
      name: match.team2.name,
      avatar: match.team2.avatar,
    },
    score: match.score,
    winner: match.winner,
    finishedAt: match.finishedAt,
  };
}
