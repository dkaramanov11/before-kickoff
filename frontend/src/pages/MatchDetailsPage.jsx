import { Link, useLocation, useParams } from 'react-router-dom'
import { useMatchDetails } from '../hooks/matches/useMatchDetails.js'
import { useMatchHistory } from '../hooks/matches/useMatchHistory.js'
import MatchHistory from '../components/matches/history/MatchHistory.jsx'
import MatchForm from '../components/matches/history/MatchForm.jsx'
import MatchStatus from '../components/matches/card/MatchStatus.jsx'
import TeamCrest from '../components/teams/TeamCrest'
import MatchPrediction from '../components/matches/prediction/MatchPrediction.jsx'
import {
    formatMatchDateTime,
    formatKickoffTime,
} from '../utils/dateTime'
import '../styles/matches/details/MatchDetails.css'

function MatchDetailsContent({ id }) {
    const location = useLocation()
    const { match, isLoading, error } = useMatchDetails(id)
    const matchHistory = useMatchHistory(id)

    const from = location.state?.from

    const hasReturnPath =
        typeof from === 'string' &&
        (
            /^\/(?:\?[^#]*)?(?:#.*)?$/.test(from) ||
            /^\/(?:teams|matches)\/[1-9]\d*(?:\?[^#]*)?(?:#.*)?$/.test(from) ||
            from === '/teams'
        )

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
                                        {match.homeTeam.shortName ??
                                            match.homeTeam.name}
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
                                        {match.awayTeam.shortName ??
                                            match.awayTeam.name}
                                    </h2>
                                </Link>

                                <span>Away</span>
                            </div>
                        </div>

                        <div className="match-details__summary">
                            {matchHistory.isLoading ? (
                                <p
                                    className="match-details__history-message"
                                    role="status"
                                >
                                    Loading team form...
                                </p>
                            ) : matchHistory.error ? (
                                <div className="match-details__history-message">
                                    <p role="alert">
                                        {matchHistory.error}
                                    </p>

                                    <button
                                        className="match-history__retry"
                                        type="button"
                                        onClick={matchHistory.retry}
                                    >
                                        Try again
                                    </button>
                                </div>
                            ) : (
                                <div className="match-details__form match-details__form--home">
                                    <MatchForm
                                        team={match.homeTeam}
                                        matches={
                                            matchHistory.history?.homeTeam
                                                .recentMatches ?? []
                                        }
                                    />
                                </div>
                            )}

                            <div className="match-details__meta">
                                <time dateTime={match.kickoffAt}>
                                    {formatMatchDateTime(match.kickoffAt)}
                                </time>

                                {match.matchday != null && (
                                    <span>Matchday {match.matchday}</span>
                                )}
                            </div>

                            {!matchHistory.isLoading &&
                                !matchHistory.error && (
                                    <div className="match-details__form match-details__form--away">
                                        <MatchForm
                                            team={match.awayTeam}
                                            matches={
                                                matchHistory.history?.awayTeam
                                                    .recentMatches ?? []
                                            }
                                        />
                                    </div>
                                )}
                        </div>
                    </div>

                    <MatchPrediction key={match.id} match={match} />

                    <div className="match-details__content">
                        <MatchHistory
                            match={match}
                            matchHistory={matchHistory}
                        />
                    </div>
                </>
            ) : null}
        </section>
    )
}

function MatchDetailsPage() {
    const { id } = useParams()

    return <MatchDetailsContent key={id} id={id} />
}

export default MatchDetailsPage