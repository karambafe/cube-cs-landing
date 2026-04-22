export interface MatchStatsPlayer {
  playerId: string;
  nickname: string;
  kills: number;
  deaths: number;
  assists: number;
  adr: number;
  kdRatio: number;
  krRatio: number;
  hsPercent: number;
  mvps: number;
}

export interface MatchStatsTeam {
  factionId: string;
  players: MatchStatsPlayer[];
}

export interface MatchStatsMap {
  mapName: string;
  roundsPlayed: number;
  score: string;
  team1: MatchStatsTeam;
  team2: MatchStatsTeam;
}

export interface MatchStats {
  maps: MatchStatsMap[];
  overall: {
    team1: MatchStatsTeam;
    team2: MatchStatsTeam;
  };
  faction1Id: string;
  faction2Id: string;
}
