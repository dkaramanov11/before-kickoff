import { Link } from 'react-router-dom'
import TeamCrest from '../../teams/TeamCrest'

function MatchDetailsTeam({ team, role }) {
    return (
        <div className="match-details__team">
            <Link
                className="match-details__team-link"
                to={`/teams/${team.id}`}
            >
                <TeamCrest
                    url={team.crestUrl}
                    size="match-details"
                />

                <h2>{team.shortName ?? team.name}</h2>
            </Link>

            <span>{role}</span>
        </div>
    )
}

export default MatchDetailsTeam