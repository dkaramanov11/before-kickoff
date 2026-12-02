import { Link } from 'react-router-dom'
import TeamCrest from './TeamCrest'
import '../../styles/teams/TeamCard.css'

function TeamCard({ team }) {
    const displayName = team.shortName ?? team.name

    return (
        <Link className="team-card" to={`/teams/${team.id}`}>
            <TeamCrest url={team.crestUrl} />

            <div className="team-card__info">
                <h2 className="team-card__name">{displayName}</h2>

                {displayName !== team.name && (
                    <p className="team-card__full-name">{team.name}</p>
                )}
            </div>

            <span className="team-card__arrow" aria-hidden="true">
                →
            </span>
        </Link>
    )
}

export default TeamCard