import { useId } from 'react'
import { Link } from 'react-router-dom'
import TeamCrest from '../teams/TeamCrest'
import { useStandings } from '../../hooks/standings/useStandings.js'
import { formatMatchDateTime } from '../../utils/dateTime'
import '../../styles/standings/StandingsTable.css'

function StandingsTable({
                            homeTeamId,
                            awayTeamId,
                            highlightedTeamId,
                            title = 'League table',
                            standings,
                        }) {
    const props = {
        homeTeamId,
        awayTeamId,
        highlightedTeamId,
        title,
    }

    if (standings) {
        return (
            <StandingsTableContent
                {...props}
                standings={standings}
            />
        )
    }

    return <LoadedStandingsTable {...props} />
}

function LoadedStandingsTable(props) {
    const standings = useStandings()

    return (
        <StandingsTableContent
            {...props}
            standings={standings}
        />
    )
}

function StandingsTableContent({
                                   homeTeamId,
                                   awayTeamId,
                                   highlightedTeamId,
                                   title,
                                   standings,
                               }) {
    const headingId = useId()

    const {
        data,
        isLoading,
        error,
        isUnavailable,
        retry,
    } = standings

    const hasStandings = data && data.standings.length > 0

    return (
        <section
            className="standings"
            aria-labelledby={headingId}
            aria-busy={isLoading}
        >
            <header className="standings__header">
                <h2 id={headingId}>{title}</h2>

                {data && (
                    <p>
                        {data.competitionName}
                        {' · '}
                        {data.seasonStartYear}
                        {'–'}
                        {String(data.seasonStartYear + 1).slice(-2)}
                    </p>
                )}
            </header>

            {isLoading ? (
                <p className="standings__message" role="status">
                    Loading standings...
                </p>
            ) : error ? (
                <div className="standings__message">
                    <p role="alert">{error}</p>

                    <button
                        type="button"
                        className="standings__retry"
                        onClick={retry}
                    >
                        Try again
                    </button>
                </div>
            ) : isUnavailable || !hasStandings ? (
                <p className="standings__message">
                    Standings are not available yet.
                </p>
            ) : (
                <>
                    <div className="standings__table-wrapper">
                        <table className="standings__table">
                            <caption className="standings__caption">
                                Latest saved {data.competitionName} standings
                            </caption>

                            <thead>
                            <tr>
                                <th scope="col" aria-label="Position">
                                    #
                                </th>

                                <th
                                    scope="col"
                                    className="standings__team-heading"
                                >
                                    Team
                                </th>

                                <th scope="col" aria-label="Played games">
                                    P
                                </th>

                                <th
                                    scope="col"
                                    aria-label="Goals for and against"
                                >
                                    G
                                </th>

                                <th scope="col" aria-label="Points">
                                    Pts
                                </th>
                            </tr>
                            </thead>

                            <tbody>
                            {data.standings.map((entry) => {
                                const role =
                                    entry.team.id === homeTeamId
                                        ? 'Home'
                                        : entry.team.id === awayTeamId
                                            ? 'Away'
                                            : null

                                const isSelectedTeam =
                                    entry.team.id === highlightedTeamId

                                const isHighlighted =
                                    role !== null || isSelectedTeam

                                return (
                                    <tr
                                        key={entry.team.id}
                                        className={
                                            isHighlighted
                                                ? 'standings__row--highlighted'
                                                : undefined
                                        }
                                    >
                                        <td>{entry.position}</td>

                                        <th
                                            scope="row"
                                            className="standings__team-cell"
                                        >
                                            <Link
                                                className="standings__team standings__team-link"
                                                to={`/teams/${entry.team.id}`}
                                            >
                                                <TeamCrest
                                                    url={entry.team.crestUrl}
                                                    size="table"
                                                />

                                                <div className="standings__team-info">
                                                        <span>
                                                            {entry.team.shortName ??
                                                                entry.team.name}
                                                        </span>

                                                    {(role || isSelectedTeam) && (
                                                        <span className="standings__team-role">
                                                                {role ?? 'Selected team'}
                                                            </span>
                                                    )}
                                                </div>
                                            </Link>
                                        </th>

                                        <td>{entry.playedGames}</td>

                                        <td className="standings__goals">
                                            {entry.goalsFor}:{entry.goalsAgainst}
                                        </td>

                                        <td className="standings__points">
                                            {entry.points}
                                        </td>
                                    </tr>
                                )
                            })}
                            </tbody>
                        </table>
                    </div>

                    <p className="standings__updated">
                        Latest saved standings. Last imported:{' '}
                        <time dateTime={data.lastSyncedAt}>
                            {formatMatchDateTime(data.lastSyncedAt)}
                        </time>
                    </p>
                </>
            )}
        </section>
    )
}

export default StandingsTable