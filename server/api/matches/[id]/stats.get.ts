import { findMatchStats } from '../../../repositories/match-stats.repo';

export default defineEventHandler(event => {
  const id = getRouterParam(event, 'id');
  if (!id) throw createError({ statusCode: 400, statusMessage: 'Match id is required' });
  const stats = findMatchStats(id);
  if (!stats) throw createError({ statusCode: 404, statusMessage: 'Stats not found' });
  return stats;
});
