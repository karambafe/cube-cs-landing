import { getTournamentInfo } from '../utils/data-source';
import type { TournamentInfo } from '~~/shared/types';

export function getTournament(): TournamentInfo {
  return getTournamentInfo();
}
