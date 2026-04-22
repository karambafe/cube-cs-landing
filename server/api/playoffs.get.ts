import { getPlayoffBracket } from '../repositories/playoffs.repo';

export default defineEventHandler(() => {
  return getPlayoffBracket();
});
