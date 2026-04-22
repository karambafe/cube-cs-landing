export type StreamPlatform = 'twitch' | 'youtube' | 'kick' | 'vk' | 'other';

export interface Organizer {
  name: string;
  url: string;
  avatar: string;
}

export interface Sponsor {
  name: string;
  logo: string;
  url: string;
}

export interface Stream {
  platform: StreamPlatform;
  name: string;
  url: string;
}

export interface TournamentInfo {
  name: string;
  tagline: string;
  cover_horizontal: string;
  cover_vertical?: string;
  prizePool: string;
  date: string;
  organizers: Organizer[];
  sponsors: Sponsor[];
  streams: Stream[];
}
