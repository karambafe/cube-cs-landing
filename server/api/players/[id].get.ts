import { findPlayerById } from '../../repositories/players.repo';

export default defineEventHandler(event => {
  const id = getRouterParam(event, 'id');
  if (!id) throw createError({ statusCode: 400, statusMessage: 'Player id is required' });
  const player = findPlayerById(id);
  if (!player) throw createError({ statusCode: 404, statusMessage: 'Player not found' });
  return player;
});
