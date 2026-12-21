import { useState } from 'react'
import '../../styles/layout/PageHeader.css'

function PageHeader() {
    const [logoFailed, setLogoFailed] = useState(false)

    return (
        <header className="page-header">
            <h1 className="page-header__title">
                {logoFailed ? (
                    <span>Premier League</span>
                ) : (
                    <img
                        className="page-header__logo"
                        src="/images/premier-league.svg"
                        alt="Premier League"
                        onError={() => setLogoFailed(true)}
                    />
                )}
            </h1>

            <p className="page-header__description">
                Fixtures, results and league standings.
            </p>
        </header>
    )
}

export default PageHeader