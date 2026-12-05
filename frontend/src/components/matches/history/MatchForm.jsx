import TeamForm from '../../teams/TeamForm.jsx'
import '../../../styles/matches/history/MatchForm.css'

function MatchForm({ team, matches }) {
    const teamName = team.shortName ?? team.name

    return (
        <div
            className="match-form-inline"
            role="group"
            aria-label={`${teamName} form before this match`}
        >
            <TeamForm matches={matches} teamId={team.id} />
        </div>
    )
}

export default MatchForm