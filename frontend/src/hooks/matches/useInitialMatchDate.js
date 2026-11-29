import { useEffect, useState } from 'react'
import { getMatches } from '../../api/matchesApi.js'
import {
    getDateInSkopje,
    getTodayDate,
    isValidCalendarDate,
} from '../../utils/calendar.js'

export function useInitialMatchDate(preferredDate = null) {
    const hasPreferredDate = isValidCalendarDate(preferredDate)

    const [initialDate, setInitialDate] = useState(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (hasPreferredDate) return

        const controller = new AbortController()

        async function loadInitialDate() {
            setInitialDate(null)
            setError(null)

            try {
                const matches = await getMatches({
                    dateFrom: getTodayDate(),
                    signal: controller.signal,
                })

                const now = Date.now()

                const nextMatch = matches
                    .filter(
                        (match) =>
                            ['SCHEDULED', 'TIMED'].includes(match.status) &&
                            match.kickoffAt &&
                            new Date(match.kickoffAt).getTime() > now,
                    )
                    .sort(
                        (first, second) =>
                            new Date(first.kickoffAt).getTime() -
                            new Date(second.kickoffAt).getTime(),
                    )[0]

                if (!controller.signal.aborted) {
                    setInitialDate(
                        nextMatch
                            ? getDateInSkopje(nextMatch.kickoffAt)
                            : getTodayDate(),
                    )
                }
            } catch {
                if (!controller.signal.aborted) {
                    setError('Unable to find the next scheduled match.')
                }
            }
        }

        loadInitialDate()

        return () => controller.abort()
    }, [hasPreferredDate])

    return {
        initialDate: hasPreferredDate ? preferredDate : initialDate,
        isLoading:
            !hasPreferredDate &&
            initialDate === null &&
            error === null,
        error: hasPreferredDate ? null : error,
    }
}