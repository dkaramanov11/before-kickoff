import { Link, useLocation } from 'react-router-dom'
import TeamCrest from './TeamCrest'
import { getTeamMatchResult } from '../../utils/matchResult'
import {
    formatMatchDateTime,
    formatKickoffTime,
} from '../../utils/dateTime'
import '../../styles/teams/TeamMatchRow.css'

const resultLabels = {
    W: 'Win',
    D: 'Draw',
    L: 'Loss',
}

function TeamMatchRow({ match, teamId }) {
    const location = useLocation()

    const homeName = match.homeTeam.shortName ?? match.homeTeam.name
    const awayName = match.awayTeam.shortName ?? match.awayTeam.name

    const isUpcoming =
        match.status === 'SCHEDULED' || match.status === 'TIMED'

    const hasScore =
        match.homeScore != null && match.awayScore != null

    const score = isUpcoming
        ? formatKickoffTime(match.kickoffAt)
        : hasScore
            ? `${match.homeScore} – ${match.awayScore}`
            : 'vs'

    const result = match.status === 'FINISHED' && hasScore
        ? getTeamMatchResult(match, teamId)
        : null

    const navigationState = {
        from: `${location.pathname}${location.search}${location.hash}`,
    }

    return (
        <article className="team-match-row">
            <div className="team-match-row__meta">
                <time dateTime={match.kickoffAt}>
                    {formatMatchDateTime(match.kickoffAt)}
                </time>

                {match.matchday != null && (
                    <span>Matchday {match.matchday}</span>
                )}
            </div>

            <div className="team-match-row__fixture">
                <Link
                    className="team-match-row__team"
                    to={`/teams/${match.homeTeam.id}`}
                >
                    <TeamCrest url={match.homeTeam.crestUrl} />
                    <span>{homeName}</span>
                </Link>

                <Link
                    className="team-match-row__score"
                    to={`/matches/${match.id}`}
                    state={navigationState}
                    aria-label={`${homeName} vs ${awayName}, ${score}, match details`}
                >
                    {score}
                </Link>

                <Link
                    className="team-match-row__team team-match-row__team--away"
                    to={`/teams/${match.awayTeam.id}`}
                >
                    <TeamCrest url={match.awayTeam.crestUrl} />
                    <span>{awayName}</span>
                </Link>
            </div>

            <div className="team-match-row__actions">
                {result && (
                    <span
                        className={`team-match-row__result team-match-row__result--${result.toLowerCase()}`}
                        aria-label={`${resultLabels[result]} for the selected team`}
                        title={`${resultLabels[result]} for the selected team`}
                    >
                        {result}
                    </span>
                )}

                <Link
                    className="team-match-row__details"
                    to={`/matches/${match.id}`}
                    state={navigationState}
                    aria-label={`View details for ${homeName} vs ${awayName}`}
                >
                    <span aria-hidden="true">→</span>
                </Link>
            </div>
        </article>
    )
}

export default TeamMatchRow