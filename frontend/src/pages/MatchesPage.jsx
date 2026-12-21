import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/layout/PageHeader'
import MatchesList from '../components/matches/list/MatchesList.jsx'
import StandingsTable from '../components/standings/StandingsTable'
import { useInitialMatchDate } from '../hooks/matches/useInitialMatchDate.js'
import LeagueNavigation from '../components/layout/LeagueNavigation'
import {
    getTodayDate,
    isValidCalendarDate,
} from '../utils/calendar'
import {
    getSavedMatchDate,
    saveMatchDate,
} from '../utils/matchDateStorage'

function MatchesPage() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [savedDate] = useState(getSavedMatchDate)
    const requestedView = searchParams.get('view')

    const activeView = [
        'overview',
        'results',
        'fixtures',
        'standings',
    ].includes(requestedView)
        ? requestedView
        : 'overview'

    const dateParam = searchParams.get('date')

    const preferredDate = isValidCalendarDate(dateParam)
        ? dateParam
        : savedDate

    const { initialDate, isLoading, error } =
        useInitialMatchDate(preferredDate)

    const selectedDate = initialDate || getTodayDate()

    useEffect(() => {
        if (isLoading) return

        saveMatchDate(selectedDate)

        if (searchParams.get('date') !== selectedDate) {
            const nextParams = new URLSearchParams(searchParams)
            nextParams.set('date', selectedDate)

            setSearchParams(nextParams, { replace: true })
        }
    }, [selectedDate, isLoading, searchParams, setSearchParams])

    function handleDateChange(date) {
        if (!isValidCalendarDate(date)) return
        if (date === selectedDate) return

        saveMatchDate(date)

        const nextParams = new URLSearchParams(searchParams)
        nextParams.set('date', date)

        setSearchParams(nextParams)
    }

    return (
        <>
            <PageHeader />
            <LeagueNavigation />

            {activeView === 'standings' ? (
                <StandingsTable />
            ) : (
                <div
                    className={
                        activeView === 'overview'
                            ? 'app__content'
                            : undefined
                    }
                >
                    {isLoading ? (
                        <section className="matches">
                            <h2>
                                {activeView === 'results'
                                    ? 'Results'
                                    : activeView === 'fixtures'
                                        ? 'Fixtures'
                                        : 'Matches'}
                            </h2>

                            <p className="matches__message" role="status">
                                Finding the next scheduled match...
                            </p>
                        </section>
                    ) : (
                        <div>
                            {error && (
                                <p role="status">
                                    {error} Showing today instead.
                                </p>
                            )}

                            <MatchesList
                                key={activeView}
                                selectedDate={selectedDate}
                                onDateChange={handleDateChange}
                                view={activeView}
                            />
                        </div>
                    )}

                    {activeView === 'overview' && <StandingsTable />}
                </div>
            )}
        </>
    )
}

export default MatchesPage