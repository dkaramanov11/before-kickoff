import { useId, useRef, useState } from 'react'
import MatchHistoryList from './MatchHistoryList.jsx'
import StandingsTable from '../../standings/StandingsTable'
import '../../../styles/matches/history/MatchHistory.css'

function MatchHistory({ match, matchHistory }) {
    const [selectedView, setSelectedView] = useState('home')
    const instanceId = useId()
    const buttonRefs = useRef([])

    const { history, isLoading, error, retry } = matchHistory

    const homeName = match.homeTeam.shortName ?? match.homeTeam.name
    const awayName = match.awayTeam.shortName ?? match.awayTeam.name

    const views = [
        {
            id: 'home',
            label: homeName,
            heading: `${homeName} — last 5 matches`,
            matches: history?.homeTeam.recentMatches ?? [],
            emptyMessage: 'No recent matches available for this team.',
        },
        {
            id: 'away',
            label: awayName,
            heading: `${awayName} — last 5 matches`,
            matches: history?.awayTeam.recentMatches ?? [],
            emptyMessage: 'No recent matches available for this team.',
        },
        {
            id: 'head-to-head',
            label: 'Head-to-head',
            heading: 'Last 5 head-to-head matches',
            matches: history?.headToHead ?? [],
            emptyMessage: 'No previous meetings available.',
        },
        {
            id: 'standings',
            label: 'Standings',
        },
    ]

    function handleKeyDown(event, index) {
        let nextIndex

        switch (event.key) {
            case 'ArrowRight':
                nextIndex = (index + 1) % views.length
                break
            case 'ArrowLeft':
                nextIndex = (index - 1 + views.length) % views.length
                break
            case 'Home':
                nextIndex = 0
                break
            case 'End':
                nextIndex = views.length - 1
                break
            default:
                return
        }

        event.preventDefault()
        setSelectedView(views[nextIndex].id)
        buttonRefs.current[nextIndex]?.focus()
    }

    return (
        <section
            className="match-history match-history--tabbed"
            aria-label="Match history and current standings"
        >
            <div
                className="match-history__tabs"
                role="tablist"
                aria-label="Match information"
            >
                {views.map((view, index) => (
                    <button
                        key={view.id}
                        ref={(element) => {
                            buttonRefs.current[index] = element
                        }}
                        id={`${instanceId}-tab-${view.id}`}
                        className="match-history__tab"
                        type="button"
                        role="tab"
                        aria-selected={selectedView === view.id}
                        aria-controls={`${instanceId}-panel-${view.id}`}
                        tabIndex={selectedView === view.id ? 0 : -1}
                        onClick={() => setSelectedView(view.id)}
                        onKeyDown={(event) => handleKeyDown(event, index)}
                    >
                        {view.label}
                    </button>
                ))}
            </div>

            {views.map((view) => (
                <div
                    key={view.id}
                    id={`${instanceId}-panel-${view.id}`}
                    role="tabpanel"
                    aria-labelledby={`${instanceId}-tab-${view.id}`}
                    hidden={selectedView !== view.id}
                    tabIndex={0}
                    className="match-history__tab-panel"
                >
                    {view.id === 'standings' ? (
                        <StandingsTable
                            title="Current standings"
                            homeTeamId={match.homeTeam.id}
                            awayTeamId={match.awayTeam.id}
                        />
                    ) : (
                        <div
                            className="match-history__results"
                            aria-busy={isLoading}
                        >
                            <h2 className="match-history__heading">
                                {view.heading}
                            </h2>

                            {isLoading ? (
                                <p
                                    className="match-history__message"
                                    role="status"
                                >
                                    Loading match history...
                                </p>
                            ) : error ? (
                                <div className="match-history__error">
                                    <p
                                        className="match-history__message"
                                        role="alert"
                                    >
                                        {error}
                                    </p>

                                    <button
                                        className="match-history__retry"
                                        type="button"
                                        onClick={retry}
                                    >
                                        Try again
                                    </button>
                                </div>
                            ) : history ? (
                                <MatchHistoryList
                                    matches={view.matches}
                                    emptyMessage={view.emptyMessage}
                                />
                            ) : (
                                <p className="match-history__message">
                                    Match history is not available.
                                </p>
                            )}
                        </div>
                    )}
                </div>
            ))}
        </section>
    )
}

export default MatchHistory     