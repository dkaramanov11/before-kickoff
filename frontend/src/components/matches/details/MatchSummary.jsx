import MatchForm from '../history/MatchForm'
import { formatMatchDateTime } from '../../../utils/dateTime'

function MatchSummary({ match, matchHistory }) {
    const { history, isLoading, error, retry } = matchHistory
    const canShowForm = !isLoading && !error

    return (
        <div className="match-details__summary">
            {isLoading ? (
                <p
                    className="match-details__history-message"
                    role="status"
                >
                    Loading team form...
                </p>
            ) : error ? (
                <div className="match-details__history-message">
                    <p role="alert">{error}</p>

                    <button
                        className="match-history__retry"
                        type="button"
                        onClick={retry}
                    >
                        Try again
                    </button>
                </div>
            ) : (
                <div className="match-details__form match-details__form--home">
                    <MatchForm
                        team={match.homeTeam}
                        matches={history?.homeTeam.recentMatches ?? []}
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

            {canShowForm && (
                <div className="match-details__form match-details__form--away">
                    <MatchForm
                        team={match.awayTeam}
                        matches={history?.awayTeam.recentMatches ?? []}
                    />
                </div>
            )}
        </div>
    )
}

export default MatchSummary