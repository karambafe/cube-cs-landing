import type { Match } from './match';

export interface PlayoffBracket {
  semiFinals: Match[];
  thirdPlace: Match | null;
  final: Match | null;
}
