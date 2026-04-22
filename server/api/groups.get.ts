import { getGroups } from '../repositories/groups.repo';

export default defineEventHandler(() => {
  return getGroups();
});
