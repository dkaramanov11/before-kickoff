import MatchStatus from '../card/MatchStatus'
import MatchDetailsTeam from './MatchDetailsTeam'
import MatchSummary from './MatchSummary'
import { formatKickoffTime } from '../../../utils/dateTime'

function MatchDetailsCard({ match, matchHistory }) {
    const isUpcoming =
        match.status === 'SCHEDULED' || match.status === 'TIMED'

    const hasScore =
        match.homeScore != null && match.awayScore != null

    const result = isUpcoming
        ? formatKickoffTime(match.kickoffAt)
        : hasScore
            ? `${match.homeScore} – ${match.awayScore}`
            : 'vs'

    return (
        <div className="match-details__card">
            <div className="match-details__status">
                <MatchStatus status={match.status} />
            </div>

            <div className="match-details__fixture">
                <MatchDetailsTeam
                    team={match.homeTeam}
                    role="Home"
                />

                <p className="match-details__score">
                    {result}
                </p>

                <MatchDetailsTeam
                    team={match.awayTeam}
                    role="Away"
                />
            </div>

            <MatchSummary
                match={match}
                matchHistory={matchHistory}
            />
        </div>
    )
}

export default MatchDetailsCard