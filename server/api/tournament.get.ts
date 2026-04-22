import { getTournament } from '../repositories/tournament.repo';

export default defineEventHandler(() => {
  return getTournament();
});
