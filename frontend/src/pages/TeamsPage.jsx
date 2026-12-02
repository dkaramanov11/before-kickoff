import { useState } from 'react'
import { useTeams } from '../hooks/teams/useTeams'
import TeamCard from '../components/teams/TeamCard'
import '../styles/teams/TeamsPage.css'

function TeamsPage() {
    const [search, setSearch] = useState('')
    const { teams, isLoading, error, retry } = useTeams()

    const query = search.trim().toLowerCase()

    const filteredTeams = teams.filter((team) =>
        [team.name, team.shortName].some(
            (name) => name?.toLowerCase().includes(query),
        ),
    )

    return (
        <section
            className="teams-page"
            aria-labelledby="teams-heading"
            aria-busy={isLoading}
        >
            <header className="teams-page__header">
                <h1 id="teams-heading">Teams</h1>
                <p>Explore teams, their form and upcoming matches.</p>
            </header>

            <div className="teams-page__search">
                <label htmlFor="team-search">Search teams</label>

                <input
                    id="team-search"
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Enter a team name..."
                    aria-controls="teams-results"
                />
            </div>

            <div id="teams-results">
                {isLoading ? (
                    <p className="teams-page__message" role="status">
                        Loading teams...
                    </p>
                ) : error ? (
                    <div className="teams-page__message">
                        <p role="alert">{error}</p>

                        <button
                            type="button"
                            className="teams-page__retry"
                            onClick={retry}
                        >
                            Try again
                        </button>
                    </div>
                ) : teams.length === 0 ? (
                    <p className="teams-page__message" role="status">
                        Teams are not available yet.
                    </p>
                ) : (
                    <>
                        <p className="teams-page__count" role="status">
                            {filteredTeams.length}{' '}
                            {filteredTeams.length === 1 ? 'team' : 'teams'} found
                        </p>

                        {filteredTeams.length === 0 ? (
                            <p className="teams-page__message">
                                No teams match your search.
                            </p>
                        ) : (
                            <ul className="teams-page__list">
                                {filteredTeams.map((team) => (
                                    <li key={team.id}>
                                        <TeamCard team={team} />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </>
                )}
            </div>
        </section>
    )
}

export default TeamsPage