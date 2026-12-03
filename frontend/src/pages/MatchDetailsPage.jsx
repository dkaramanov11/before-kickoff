import { Link, useLocation, useParams } from 'react-router-dom'
import { useMatchDetails } from '../hooks/matches/useMatchDetails.js'
import MatchHistory from '../components/matches/history/MatchHistory.jsx'
import MatchStatus from '../components/matches/card/MatchStatus.jsx'
import StandingsTable from '../components/standings/StandingsTable'
import TeamCrest from '../components/teams/TeamCrest'
import MatchPrediction from '../components/matches/prediction/MatchPrediction.jsx'
import {
    formatMatchDateTime,
    formatKickoffTime,
} from '../utils/dateTime'
import '../styles/matches/details/MatchDetails.css'

function MatchDetailsPage() {
    const { id } = useParams()
    const location = useLocation()
    const { match, isLoading, error } = useMatchDetails(id)

    const from = location.state?.from

    const hasReturnPath =
        typeof from === 'string' &&
        /^\/(?:\?[^#]*)?(?:#.*)?$/.test(from) ||
        typeof from === 'string' &&
        /^\/(?:teams|matches)\/[1-9]\d*(?:\?[^#]*)?(?:#.*)?$/.test(from) ||
        from === '/teams'

    const backPath = hasReturnPath ? from : '/'

    const backLabel = backPath.startsWith('/teams/')
        ? 'Back to team'
        : backPath.startsWith('/matches/')
            ? 'Back to previous match'
            : backPath === '/teams'
                ? 'Back to teams'
                : 'Back to matches'

    const isUpcoming =
        match?.status === 'SCHEDULED' || match?.status === 'TIMED'

    const hasScore =
        match != null &&
        match.homeScore != null &&
        match.awayScore != null

    const result = !match
        ? null
        : isUpcoming
            ? formatKickoffTime(match.kickoffAt)
            : hasScore
                ? `${match.homeScore} – ${match.awayScore}`
                : 'vs'

    return (
        <section className="match-details" aria-busy={isLoading}>
            <Link className="match-details__back" to={backPath}>
                ← {backLabel}
            </Link>

            <h1>Match details</h1>

            {isLoading ? (
                <p role="status">Loading match details...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : match ? (
                <>
                    <div className="match-details__card">
                        <div className="match-details__status">
                            <MatchStatus status={match.status} />
                        </div>

                        <div className="match-details__fixture">
                            <div className="match-details__team">
                                <Link
                                    className="match-details__team-link"
                                    to={`/teams/${match.homeTeam.id}`}
                                >
                                    <TeamCrest
                                        url={match.homeTeam.crestUrl}
                                        size="match-details"
                                    />

                                    <h2>
                                        {match.homeTeam.shortName ?? match.homeTeam.name}
                                    </h2>
                                </Link>

                                <span>Home</span>
                            </div>

                            <p className="match-details__score">
                                {result}
                            </p>

                            <div className="match-details__team">
                                <Link
                                    className="match-details__team-link"
                                    to={`/teams/${match.awayTeam.id}`}
                                >
                                    <TeamCrest
                                        url={match.awayTeam.crestUrl}
                                        size="match-details"
                                    />

                                    <h2>
                                        {match.awayTeam.shortName ?? match.awayTeam.name}
                                    </h2>
                                </Link>

                                <span>Away</span>
                            </div>
                        </div>

                        <div className="match-details__meta">
                            <time dateTime={match.kickoffAt}>
                                {formatMatchDateTime(match.kickoffAt)}
                            </time>

                            {match.matchday != null && (
                                <span>Matchday {match.matchday}</span>
                            )}
                        </div>
                    </div>

                    <MatchPrediction key={match.id} match={match} />

                    <div className="match-details__content">
                        <MatchHistory key={match.id} match={match} />

                        <StandingsTable
                            title="Current standings"
                            homeTeamId={match.homeTeam.id}
                            awayTeamId={match.awayTeam.id}
                        />
                    </div>
                </>
            ) : null}
        </section>
    )
}

export default MatchDetailsPage