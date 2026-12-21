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
    const activeView = searchParams.get('view') ?? 'overview'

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
                <div className="app__content">
                    {isLoading ? (
                        <section className="matches">
                            <h2>Matches</h2>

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
                                selectedDate={selectedDate}
                                onDateChange={handleDateChange}
                            />
                        </div>
                    )}

                    <StandingsTable />
                </div>
            )}
        </>
    )
}

export default MatchesPage