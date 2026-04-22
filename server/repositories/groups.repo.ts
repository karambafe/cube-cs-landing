import { allMatches } from './matches.repo';
import { findTeams } from './teams.repo';
import type { GroupId, GroupStanding, GroupTable, Match, Team } from '~~/shared/types';

const GROUPS: GroupId[] = ['GROUP_A', 'GROUP_B'];
const QUALIFIED_SLOTS = 2;

interface Scratch {
  team: Team;
  played: number;
  wins: number;
  losses: number;
  roundsWon: number;
  roundsLost: number;
  headToHead: Map<string, number>;
}

function teamsInGroup(matches: Match[], allTeams: Team[], groupId: GroupId): Team[] {
  const ids = new Set<string>();
  for (const m of matches) {
    if (m.stage !== 'GROUP' || m.subStage !== groupId) continue;
    ids.add(m.team1.internalTeamId);
    ids.add(m.team2.internalTeamId);
  }
  return allTeams.filter(t => ids.has(t.id));
}

function computeGroup(groupId: GroupId, allTeams: Team[], matches: Match[]): GroupTable {
  const teams = teamsInGroup(matches, allTeams, groupId);
  const scratch = new Map<string, Scratch>();

  for (const t of teams) {
    scratch.set(t.id, {
      team: t,
      played: 0,
      wins: 0,
      losses: 0,
      roundsWon: 0,
      roundsLost: 0,
      headToHead: new Map(),
    });
  }

  for (const m of matches) {
    if (m.stage !== 'GROUP' || m.subStage !== groupId || m.status !== 'FINISHED') continue;

    const a = scratch.get(m.team1.internalTeamId);
    const b = scratch.get(m.team2.internalTeamId);
    if (!a || !b) continue;

    a.played += 1;
    b.played += 1;
    a.roundsWon += m.score.team1;
    a.roundsLost += m.score.team2;
    b.roundsWon += m.score.team2;
    b.roundsLost += m.score.team1;

    if (m.winner === 'team1') {
      a.wins += 1;
      b.losses += 1;
      a.headToHead.set(b.team.id, (a.headToHead.get(b.team.id) ?? 0) + 1);
    } else if (m.winner === 'team2') {
      b.wins += 1;
      a.losses += 1;
      b.headToHead.set(a.team.id, (b.headToHead.get(a.team.id) ?? 0) + 1);
    }
  }

  const rows = [...scratch.values()];
  rows.sort((x, y) => {
    const pointsX = x.wins * 3;
    const pointsY = y.wins * 3;
    if (pointsY !== pointsX) return pointsY - pointsX;
    const diffX = x.roundsWon - x.roundsLost;
    const diffY = y.roundsWon - y.roundsLost;
    if (diffY !== diffX) return diffY - diffX;
    if (y.roundsWon !== x.roundsWon) return y.roundsWon - x.roundsWon;
    const h2hXY = x.headToHead.get(y.team.id) ?? 0;
    const h2hYX = y.headToHead.get(x.team.id) ?? 0;
    if (h2hYX !== h2hXY) return h2hYX - h2hXY;
    return x.team.id.localeCompare(y.team.id);
  });

  const standings: GroupStanding[] = rows.map((r, i) => ({
    teamId: r.team.id,
    team: r.team,
    played: r.played,
    wins: r.wins,
    losses: r.losses,
    roundsWon: r.roundsWon,
    roundsLost: r.roundsLost,
    roundsDiff: r.roundsWon - r.roundsLost,
    points: r.wins * 3,
    rank: i + 1,
    qualified: i < QUALIFIED_SLOTS,
  }));

  return { id: groupId, standings };
}

export function getGroups(): GroupTable[] {
  const teams = findTeams();
  const matches = allMatches();
  return GROUPS.map(g => computeGroup(g, teams, matches));
}
