import matchesJson from '~~/shared/data/matches.json'
import teamsJson from '~~/shared/data/internal_teams.json'
import tournamentJson from '~~/shared/data/tournament.json'
import type { RawMatch } from '~~/shared/types/raw-faceit'
import type { InternalTeamRaw, TournamentInfo } from '~~/shared/types'

export function getRawMatches(): RawMatch[] {
  return matchesJson as unknown as RawMatch[]
}

export function getInternalTeams(): InternalTeamRaw[] {
  return teamsJson as InternalTeamRaw[]
}

export function getTournamentInfo(): TournamentInfo {
  return tournamentJson as TournamentInfo
}
