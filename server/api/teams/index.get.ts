import { findTeams } from '../../repositories/teams.repo';

export default defineEventHandler(() => {
  return findTeams();
});
