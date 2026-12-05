import { Link, useLocation, useParams } from 'react-router-dom'
import { useMatchDetails } from '../hooks/matches/useMatchDetails.js'
import { useMatchHistory } from '../hooks/matches/useMatchHistory.js'
import { getMatchBackNavigation } from '../utils/matchNavigation'
import MatchDetailsCard from '../components/matches/details/MatchDetailsCard'
import MatchHistory from '../components/matches/history/MatchHistory.jsx'
import MatchPrediction from '../components/matches/prediction/MatchPrediction.jsx'
import '../styles/matches/details/MatchDetails.css'

function MatchDetailsContent({ id }) {
    const location = useLocation()
    const { match, isLoading, error } = useMatchDetails(id)
    const matchHistory = useMatchHistory(id)

    const { path: backPath, label: backLabel } =
        getMatchBackNavigation(location.state?.from)

    return (
        <section className="match-details" aria-busy={isLoading}>
            <Link className="match-details__back" to={backPath}>
                ← {backLabel}
            </Link>

            <h1>Match details</h1>

            {isLoading ? (
                <p role="status">Loading match details...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : match ? (
                <>
                    <MatchDetailsCard
                        match={match}
                        matchHistory={matchHistory}
                    />

                    <MatchPrediction key={match.id} match={match} />

                    <div className="match-details__content">
                        <MatchHistory
                            match={match}
                            matchHistory={matchHistory}
                        />
                    </div>
                </>
            ) : null}
        </section>
    )
}

function MatchDetailsPage() {
    const { id } = useParams()

    return <MatchDetailsContent key={id} id={id} />
}

export default MatchDetailsPage