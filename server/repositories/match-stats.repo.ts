import { getRawMatchStats } from '../utils/data-source';
import type {
  RawMatchStatsEntry,
  RawMatchStatsTeam,
  RawMatchStatsPlayer,
} from '../utils/data-source';
import type { MatchStats, MatchStatsMap, MatchStatsPlayer } from '~~/shared/types';

let cache: Map<string, MatchStats> | null = null;

function num(s: string | undefined): number {
  return parseFloat(s ?? '0') || 0;
}

function mapPlayer(raw: RawMatchStatsPlayer): MatchStatsPlayer {
  const s = raw.player_stats;
  return {
    playerId: raw.player_id,
    nickname: raw.nickname,
    kills: num(s['Kills']),
    deaths: num(s['Deaths']),
    assists: num(s['Assists']),
    adr: num(s['ADR']),
    kdRatio: num(s['K/D Ratio']),
    krRatio: num(s['K/R Ratio']),
    hsPercent: num(s['Headshots %']),
    mvps: num(s['MVPs']),
  };
}

interface RoundTeamEntry {
  team: RawMatchStatsTeam;
  roundsPlayed: number;
}

function aggregatePlayers(roundEntries: RoundTeamEntry[]): MatchStatsPlayer[] {
  const byPlayer = new Map<
    string,
    {
      nickname: string;
      kills: number;
      deaths: number;
      assists: number;
      damage: number;
      headshots: number;
      mvps: number;
      rounds: number;
    }
  >();

  for (const { team, roundsPlayed } of roundEntries) {
    for (const p of team.players) {
      const s = p.player_stats;
      const existing = byPlayer.get(p.player_id);
      const kills = num(s['Kills']);
      const deaths = num(s['Deaths']);
      const assists = num(s['Assists']);
      const damage = num(s['Damage']);
      const headshots = num(s['Headshots']);
      const mvps = num(s['MVPs']);
      if (existing) {
        existing.kills += kills;
        existing.deaths += deaths;
        existing.assists += assists;
        existing.damage += damage;
        existing.headshots += headshots;
        existing.mvps += mvps;
        existing.rounds += roundsPlayed;
      } else {
        byPlayer.set(p.player_id, {
          nickname: p.nickname,
          kills,
          deaths,
          assists,
          damage,
          headshots,
          mvps,
          rounds: roundsPlayed,
        });
      }
    }
  }

  const players: MatchStatsPlayer[] = [];
  for (const [playerId, agg] of byPlayer) {
    const kd = agg.deaths > 0 ? agg.kills / agg.deaths : agg.kills;
    const kr = agg.rounds > 0 ? agg.kills / agg.rounds : 0;
    const adr = agg.rounds > 0 ? agg.damage / agg.rounds : 0;
    const hs = agg.kills > 0 ? (agg.headshots / agg.kills) * 100 : 0;
    players.push({
      playerId,
      nickname: agg.nickname,
      kills: agg.kills,
      deaths: agg.deaths,
      assists: agg.assists,
      adr: Math.round(adr * 10) / 10,
      kdRatio: Math.round(kd * 100) / 100,
      krRatio: Math.round(kr * 100) / 100,
      hsPercent: Math.round(hs),
      mvps: agg.mvps,
    });
  }

  return players;
}

function processEntry(entry: RawMatchStatsEntry): MatchStats {
  const faction1Id = entry.rounds[0]?.teams[0]?.team_id ?? '';
  const faction2Id = entry.rounds[0]?.teams[1]?.team_id ?? '';

  const maps: MatchStatsMap[] = entry.rounds.map(round => {
    const roundsPlayed = parseInt(round.round_stats.Rounds, 10) || 0;
    const rawTeam1 = round.teams[0]!;
    const rawTeam2 = round.teams[1]!;
    return {
      mapName: round.round_stats.Map,
      roundsPlayed,
      score: round.round_stats.Score,
      team1: { factionId: rawTeam1.team_id, players: rawTeam1.players.map(mapPlayer) },
      team2: { factionId: rawTeam2.team_id, players: rawTeam2.players.map(mapPlayer) },
    };
  });

  const team1Entries: RoundTeamEntry[] = entry.rounds
    .filter(r => r.teams[0] !== undefined)
    .map(r => ({ team: r.teams[0]!, roundsPlayed: parseInt(r.round_stats.Rounds, 10) || 0 }));
  const team2Entries: RoundTeamEntry[] = entry.rounds
    .filter(r => r.teams[1] !== undefined)
    .map(r => ({ team: r.teams[1]!, roundsPlayed: parseInt(r.round_stats.Rounds, 10) || 0 }));

  const overall: MatchStats['overall'] = {
    team1: { factionId: faction1Id, players: aggregatePlayers(team1Entries) },
    team2: { factionId: faction2Id, players: aggregatePlayers(team2Entries) },
  };

  return { maps, overall, faction1Id, faction2Id };
}

function loadAll(): Map<string, MatchStats> {
  if (cache) return cache;
  cache = new Map();
  for (const entry of getRawMatchStats()) {
    cache.set(entry.match_id, processEntry(entry));
  }
  return cache;
}

export function findMatchStats(matchId: string): MatchStats | null {
  return loadAll().get(matchId) ?? null;
}
