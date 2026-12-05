export function getMatchBackNavigation(from) {
    const hasReturnPath =
        typeof from === 'string' &&
        (
            /^\/(?:\?[^#]*)?(?:#.*)?$/.test(from) ||
            /^\/(?:teams|matches)\/[1-9]\d*(?:\?[^#]*)?(?:#.*)?$/.test(from) ||
            from === '/teams'
        )

    const path = hasReturnPath ? from : '/'

    if (path.startsWith('/teams/')) {
        return { path, label: 'Back to team' }
    }

    if (path.startsWith('/matches/')) {
        return { path, label: 'Back to previous match' }
    }

    if (path === '/teams') {
        return { path, label: 'Back to teams' }
    }

    return { path, label: 'Back to matches' }
}