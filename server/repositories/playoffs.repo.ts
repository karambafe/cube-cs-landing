import { allMatches } from './matches.repo';
import type { PlayoffBracket } from '~~/shared/types';

export function getPlayoffBracket(): PlayoffBracket {
  const matches = allMatches().filter(m => m.stage === 'PLAY_OFF');
  const semiFinals = matches
    .filter(m => m.subStage === 'SEMI_FINAL')
    .sort((a, b) => a.finishedAt.localeCompare(b.finishedAt));
  const thirdPlace = matches.find(m => m.subStage === 'THIRD_PLACE') ?? null;
  const final = matches.find(m => m.subStage === 'FINAL') ?? null;
  return { semiFinals, thirdPlace, final };
}
