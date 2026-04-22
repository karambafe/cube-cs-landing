import { findPlayers } from '../../repositories/players.repo';

export default defineEventHandler(() => {
  return findPlayers();
});
