import { Link, NavLink, useMatch } from 'react-router-dom'
import '../../styles/layout/Sidebar.css'

function Sidebar() {
    const isMatchesPage = useMatch('/')
    const isMatchDetailsPage = useMatch('/matches/:id')
    const isMatchesActive = Boolean(isMatchesPage || isMatchDetailsPage)

    return (
        <aside className="sidebar">
            <div className="sidebar__brand">
                <span className="sidebar__monogram" aria-hidden="true">
                    BK
                </span>

                <span className="sidebar__name">
                    Before
                    <br />
                    Kickoff
                </span>
            </div>

            <nav className="sidebar__navigation" aria-label="Main navigation">
                <Link
                    className={
                        isMatchesActive
                            ? 'sidebar__link sidebar__link--active'
                            : 'sidebar__link'
                    }
                    to="/"
                    aria-current={
                        isMatchesPage
                            ? 'page'
                            : isMatchDetailsPage
                                ? 'location'
                                : undefined
                    }
                >
                    Matches
                </Link>

                <NavLink
                    to="/teams"
                    className={({ isActive }) =>
                        isActive
                            ? 'sidebar__link sidebar__link--active'
                            : 'sidebar__link'
                    }
                >
                    Teams
                </NavLink>

                <span className="sidebar__link sidebar__link--disabled">
                    Predictions
                    <span className="sidebar__soon">Soon</span>
                </span>

                <span className="sidebar__link sidebar__link--disabled">
                    Model performance
                    <span className="sidebar__soon">Soon</span>
                </span>
            </nav>

            <div className="sidebar__footer">
                <p>Premier League</p>
                <span>Football match analysis</span>
            </div>
        </aside>
    )
}

export default Sidebar