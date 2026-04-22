export interface RawMapInfo {
  game_map_id: string;
  guid: string;
  class_name: string;
  name: string;
  image_sm: string;
  image_lg: string;
}

export interface RawPlayer {
  player_id: string;
  nickname: string;
  avatar: string;
  membership: string;
  game_player_id: string;
  game_player_name: string;
  game_skill_level: number;
  anticheat_required: boolean;
}

export interface RawFaction {
  internal_team_id: string;
  faction_id: string;
  leader: string;
  avatar: string;
  roster: RawPlayer[];
  substituted: boolean;
  name: string;
  type: string;
}

export interface RawScore {
  faction1: number;
  faction2: number;
}

export interface RawResults {
  winner: 'faction1' | 'faction2' | '';
  score: RawScore;
}

export interface RawDetailedResult {
  asc_score: boolean;
  winner: 'faction1' | 'faction2';
  factions: {
    faction1: { score: number };
    faction2: { score: number };
  };
}

export interface RawVoting {
  voted_entity_types?: string[];
  map?: {
    pick?: string[];
    entities?: Array<{
      name: string;
      class_name: string;
      game_map_id: string;
      guid: string;
      image_lg: string;
      image_sm: string;
    }>;
  };
  location?: {
    pick?: string[];
    entities?: Array<Record<string, unknown>>;
  };
}

export interface RawMatchInstance {
  id: string;
  round: number;
  demos: string[];
}

export interface RawMatch {
  match_id: string;
  stage: 'GROUP' | 'PLAY_OFF';
  sub_stage: 'GROUP_A' | 'GROUP_B' | 'SEMI_FINAL' | 'THIRD_PLACE' | 'FINAL';
  version: number;
  game: string;
  region: string;
  competition_id: string;
  competition_type: string;
  competition_name: string;
  organizer_id: string;
  teams: {
    faction1: RawFaction;
    faction2: RawFaction;
  };
  voting: RawVoting;
  calculate_elo: boolean;
  configured_at: number;
  started_at: number;
  finished_at: number;
  demo_url: string[];
  chat_room_id: string;
  best_of: 1 | 3;
  results: RawResults;
  detailed_results: RawDetailedResult[];
  status: 'FINISHED' | 'ONGOING' | 'SCHEDULED';
  faceit_url: string;
  instances: RawMatchInstance[];
}
