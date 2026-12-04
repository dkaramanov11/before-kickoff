import { Link, useParams } from 'react-router-dom'
import { useTeamDetails } from '../hooks/teams/useTeamDetails.js'
import { useTeamMatches } from '../hooks/teams/useTeamMatches.js'
import { useStandings } from '../hooks/standings/useStandings.js'
import TeamCrest from '../components/teams/TeamCrest'
import TeamForm from '../components/teams/TeamForm'
import TeamMatches from '../components/teams/TeamMatches'
import TeamStandings from '../components/teams/TeamStandings'
import TeamTabs from '../components/teams/TeamTabs'
import StandingsTable from '../components/standings/StandingsTable'
import '../styles/teams/TeamDetails.css'

function TeamDetailsContent({ id }) {
    const { team, isLoading, error, retry } = useTeamDetails(id)
    const teamMatches = useTeamMatches(id)
    const standings = useStandings()

    const standingEntry = standings.data?.standings.find(
        (entry) => entry.team.id === team?.id,
    )

    return (
        <section
            className="team-details"
            aria-labelledby="team-details-heading"
            aria-busy={isLoading}
        >
            <Link className="team-details__back" to="/teams">
                ← Back to teams
            </Link>

            {isLoading ? (
                <>
                    <h1 id="team-details-heading">Team details</h1>

                    <p className="team-details__message" role="status">
                        Loading team details...
                    </p>
                </>
            ) : error ? (
                <>
                    <h1 id="team-details-heading">Team details</h1>

                    <div className="team-details__panel">
                        <p className="team-details__message" role="alert">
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
                </>
            ) : team ? (
                <>
                    <header className="team-details__header">
                        <div className="team-details__overview">
                            <TeamCrest
                                url={team.crestUrl}
                                size="team-details"
                            />

                            <div className="team-details__identity">
                                <h1 id="team-details-heading">
                                    {team.shortName ?? team.name}
                                </h1>

                                {team.shortName &&
                                    team.shortName !== team.name && (
                                        <p>{team.name}</p>
                                    )}

                                {standings.data && (
                                    <p>
                                        {standings.data.competitionName}
                                        {' · '}
                                        {standings.data.seasonStartYear}
                                        {'–'}
                                        {String(
                                            standings.data.seasonStartYear + 1,
                                        ).slice(-2)}
                                    </p>
                                )}
                            </div>
                        </div>

                        <section
                            className="team-details__form"
                            aria-labelledby="team-form-heading"
                            aria-busy={teamMatches.isLoading}
                        >
                            <h2 id="team-form-heading">Recent form</h2>

                            {teamMatches.isLoading ? (
                                <p
                                    className="team-details__message"
                                    role="status"
                                >
                                    Loading form...
                                </p>
                            ) : teamMatches.error ? (
                                <>
                                    <p
                                        className="team-details__message"
                                        role="alert"
                                    >
                                        {teamMatches.error}
                                    </p>

                                    <button
                                        className="team-details__retry"
                                        type="button"
                                        onClick={teamMatches.retry}
                                    >
                                        Try again
                                    </button>
                                </>
                            ) : teamMatches.data ? (
                                <TeamForm
                                    matches={teamMatches.data.recentMatches}
                                    teamId={team.id}
                                />
                            ) : (
                                <p className="team-details__message">
                                    No recent matches available.
                                </p>
                            )}
                        </section>

                        <section
                            className="team-details__standing-summary"
                            aria-label="Current league standing"
                            aria-busy={standings.isLoading}
                        >
                            {standings.isLoading ? (
                                <p
                                    className="team-details__message"
                                    role="status"
                                >
                                    Loading standing...
                                </p>
                            ) : standings.error ? (
                                <div>
                                    <p
                                        className="team-details__message"
                                        role="alert"
                                    >
                                        {standings.error}
                                    </p>

                                    <button
                                        className="team-details__retry"
                                        type="button"
                                        onClick={standings.retry}
                                    >
                                        Try again
                                    </button>
                                </div>
                            ) : standings.isUnavailable || !standingEntry ? (
                                <p className="team-details__message">
                                    Current standing is not available.
                                </p>
                            ) : (
                                <dl className="team-details__highlights">
                                    <div className="team-details__highlight">
                                        <dt>Position</dt>
                                        <dd>{standingEntry.position}</dd>
                                    </div>

                                    <div className="team-details__highlight">
                                        <dt>Points</dt>
                                        <dd>{standingEntry.points}</dd>
                                    </div>
                                </dl>
                            )}
                        </section>
                    </header>

                    <TeamTabs
                        results={
                            <TeamMatches
                                teamMatches={teamMatches}
                                type="results"
                            />
                        }
                        fixtures={
                            <TeamMatches
                                teamMatches={teamMatches}
                                type="fixtures"
                            />
                        }
                        standings={
                            <StandingsTable
                                title="Current standings"
                                standings={standings}
                                highlightedTeamId={team.id}
                            />
                        }
                        stats={
                            <TeamStandings
                                teamId={team.id}
                                standings={standings}
                            />
                        }
                    />
                </>
            ) : null}
        </section>
    )
}

function TeamDetailsPage() {
    const { id } = useParams()

    return <TeamDetailsContent key={id} id={id} />
}

export default TeamDetailsPage