import MatchCard from '../matches/card/MatchCard.jsx'
import '../../styles/teams/TeamMatches.css'
import TeamMatchRow from './TeamMatchRow'

function TeamMatches({ teamMatches, type = 'results' }) {
    const { data, isLoading, error, retry } = teamMatches
    const isResults = type === 'results'

    const title = isResults ? 'Last 5 matches' : 'Next 5 matches'
    const matches = data
        ? isResults
            ? data.recentMatches
            : data.upcomingMatches
        : []

    const emptyMessage = isResults
        ? 'No recent matches available.'
        : 'No upcoming matches scheduled.'

    return (
        <section
            className="team-matches__section"
            aria-label={title}
            aria-busy={isLoading}
        >
            <h2>{title}</h2>

            {isLoading ? (
                <p className="team-matches__message" role="status">
                    Loading team matches...
                </p>
            ) : error ? (
                <div>
                    <p className="team-matches__message" role="alert">
                        {error}
                    </p>

                    <button
                        className="team-details__retry"
                        type="button"
                        onClick={retry}
                    >
                        Try again
                    </button>
                </div>
            ) : matches.length === 0 ? (
                <p className="team-matches__message">
                    {emptyMessage}
                </p>
            ) : (
                <ul className="team-matches__list">
                    {matches.map((match) => (
                        <li key={match.id}>
                            <TeamMatchRow
                                match={match}
                                teamId={data.teamId}
                            />
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default TeamMatches