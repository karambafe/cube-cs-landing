import { findTeamById } from '../../repositories/teams.repo';

export default defineEventHandler(event => {
  const id = getRouterParam(event, 'id');
  if (!id) throw createError({ statusCode: 400, statusMessage: 'Team id is required' });
  const team = findTeamById(id);
  if (!team) throw createError({ statusCode: 404, statusMessage: 'Team not found' });
  return team;
});
