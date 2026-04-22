import { findMatches } from '../../repositories/matches.repo';
import type { MatchStage, MatchSubStage } from '~~/shared/types';

export default defineEventHandler(event => {
  const query = getQuery(event);
  return findMatches({
    stage: query.stage as MatchStage | undefined,
    subStage: query.sub_stage as MatchSubStage | undefined,
    teamId: query.team_id as string | undefined,
    playerId: query.player_id as string | undefined,
  });
});
