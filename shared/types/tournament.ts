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
  cover: string;
  prizePool: string;
  startDate: string;
  endDate: string;
  organizers: Organizer[];
  sponsors: Sponsor[];
  streams: Stream[];
}
