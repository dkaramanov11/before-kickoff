import { isValidCalendarDate } from './calendar'

const STORAGE_KEY = 'before-kickoff:selected-match-date'

export function getSavedMatchDate() {
    try {
        const value = sessionStorage.getItem(STORAGE_KEY)

        return isValidCalendarDate(value) ? value : null
    } catch {
        return null
    }
}

export function saveMatchDate(value) {
    if (!isValidCalendarDate(value)) return

    try {
        sessionStorage.setItem(STORAGE_KEY, value)
    } catch {
        // Navigation still works if browser storage is unavailable.
    }
}