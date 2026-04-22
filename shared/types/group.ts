import type { Team } from './team';
import type { MatchSubStage } from './match';

export type GroupId = Extract<MatchSubStage, 'GROUP_A' | 'GROUP_B'>;

export interface GroupStanding {
  teamId: string;
  team: Team;
  played: number;
  wins: number;
  losses: number;
  roundsWon: number;
  roundsLost: number;
  roundsDiff: number;
  points: number;
  rank: number;
  qualified: boolean;
}

export interface GroupTable {
  id: GroupId;
  standings: GroupStanding[];
}
