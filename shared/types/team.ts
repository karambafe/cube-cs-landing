import type { Player } from './player';

export interface InternalTeamRaw {
  team_id: string;
  name: string;
  leader_id: string;
  avatar_url?: string;
  result?: string;
}

export interface Team {
  id: string;
  name: string;
  leaderId: string;
  avatar: string;
  roster: Player[];
  matchesPlayed: number;
  wins: number;
  losses: number;
  result: string;
}
