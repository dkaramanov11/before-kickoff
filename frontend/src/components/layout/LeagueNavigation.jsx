import { Link, useSearchParams } from 'react-router-dom'
import '../../styles/layout/LeagueNavigation.css'

const views = [
    { id: 'overview', label: 'Overview' },
    { id: 'results', label: 'Results' },
    { id: 'fixtures', label: 'Fixtures' },
    { id: 'standings', label: 'Standings' },
]

function LeagueNavigation() {
    const [searchParams] = useSearchParams()
    const requestedView = searchParams.get('view')

    const activeView = views.some((view) => view.id === requestedView)
        ? requestedView
        : 'overview'

    function getViewPath(view) {
        const params = new URLSearchParams(searchParams)

        if (view === 'overview') {
            params.delete('view')
        } else {
            params.set('view', view)
        }

        const query = params.toString()

        return query ? `/?${query}` : '/'
    }

    return (
        <nav
            className="league-navigation"
            aria-label="Premier League navigation"
        >
            {views.map((view) => (
                <Link
                    key={view.id}
                    className="league-navigation__link"
                    to={getViewPath(view.id)}
                    aria-current={
                        activeView === view.id ? 'page' : undefined
                    }
                >
                    {view.label}
                </Link>
            ))}
        </nav>
    )
}

export default LeagueNavigation