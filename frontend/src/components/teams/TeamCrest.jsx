import { useState } from 'react'
import '../../styles/teams/TeamCrest.css'

function TeamCrest({ url, size = 'card' }) {
    const [failedUrl, setFailedUrl] = useState(null)

    const canDisplayImage = Boolean(url) && failedUrl !== url

    return (
        <span
            className={`team-crest team-crest--${size}`}
            aria-hidden="true"
        >
            {canDisplayImage ? (
                <img
                    key={url}
                    src={url}
                    alt=""
                    loading="lazy"
                    onError={() => setFailedUrl(url)}
                />
            ) : (
                <span className="team-crest__placeholder">—</span>
            )}
        </span>
    )
}

export default TeamCrest