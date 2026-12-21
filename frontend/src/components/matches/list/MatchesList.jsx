import { useMatches } from '../../../hooks/matches/useMatches.js'
import MatchWeekPicker from './MatchWeekPicker.jsx'
import MatchCard from '../card/MatchCard.jsx'
import '../../../styles/matches/list/MatchesList.css'

const viewSettings = {
    overview: {
        title: 'Matches',
        emptyMessage: 'No matches found for this date.',
    },
    results: {
        title: 'Results',
        emptyMessage: 'No finished matches for this date.',
    },
    fixtures: {
        title: 'Fixtures',
        emptyMessage: 'No upcoming matches scheduled for this date.',
    },
}

function MatchesList({
                         selectedDate,
                         onDateChange,
                         view = 'overview',
                     }) {
    const settings = viewSettings[view] ?? viewSettings.overview

    const { matches, isLoading, error } = useMatches({
        dateFrom: selectedDate,
        dateTo: selectedDate,
        status: view === 'results' ? 'FINISHED' : '',
    })

    const visibleMatches = view === 'fixtures'
        ? matches.filter((match) =>
            ['SCHEDULED', 'TIMED'].includes(match.status),
        )
        : matches

    return (
        <section
            id="matches"
            className="matches"
            aria-labelledby="matches-heading"
            aria-busy={isLoading}
        >
            <h2 id="matches-heading">{settings.title}</h2>

            <MatchWeekPicker
                selectedDate={selectedDate}
                onDateChange={onDateChange}
            />

            {isLoading ? (
                <p className="matches__message" role="status">
                    Loading matches...
                </p>
            ) : error ? (
                <p className="matches__message" role="alert">
                    Unable to load matches. Please try again later.
                </p>
            ) : visibleMatches.length === 0 ? (
                <p className="matches__message">
                    {settings.emptyMessage}
                </p>
            ) : (
                <ul className="matches__list">
                    {visibleMatches.map((match) => (
                        <li key={match.id}>
                            <MatchCard match={match} />
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default MatchesList