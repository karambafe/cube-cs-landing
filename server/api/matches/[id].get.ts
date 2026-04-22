import { findMatchById } from '../../repositories/matches.repo';

export default defineEventHandler(event => {
  const id = getRouterParam(event, 'id');
  if (!id) throw createError({ statusCode: 400, statusMessage: 'Match id is required' });
  const match = findMatchById(id);
  if (!match) throw createError({ statusCode: 404, statusMessage: 'Match not found' });
  return match;
});
