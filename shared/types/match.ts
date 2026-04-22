import type { Player } from './player';

export type MatchStage = 'GROUP' | 'PLAY_OFF';
export type MatchSubStage = 'GROUP_A' | 'GROUP_B' | 'SEMI_FINAL' | 'THIRD_PLACE' | 'FINAL';
export type MatchStatus = 'FINISHED' | 'ONGOING' | 'SCHEDULED';
export type TeamSide = 'team1' | 'team2';

export interface MatchTeam {
  internalTeamId: string;
  factionId: string;
  name: string;
  avatar: string;
  roster: Player[];
}

export interface MapResult {
  map: string;
  mapName: string;
  imageSm: string;
  imageLg: string;
  team1Score: number;
  team2Score: number;
  winner: TeamSide;
  pickedBy: TeamSide | null;
}

export interface Match {
  id: string;
  stage: MatchStage;
  subStage: MatchSubStage;
  bestOf: 1 | 3;
  status: MatchStatus;
  team1: MatchTeam;
  team2: MatchTeam;
  score: { team1: number; team2: number };
  winner: TeamSide | null;
  maps: MapResult[];
  startedAt: string;
  finishedAt: string;
  faceitUrl: string;
  demoUrls: string[];
}

export interface MatchListItem {
  id: string;
  stage: MatchStage;
  subStage: MatchSubStage;
  bestOf: 1 | 3;
  status: MatchStatus;
  team1: Pick<MatchTeam, 'internalTeamId' | 'name' | 'avatar'>;
  team2: Pick<MatchTeam, 'internalTeamId' | 'name' | 'avatar'>;
  score: { team1: number; team2: number };
  winner: TeamSide | null;
  finishedAt: string;
}
