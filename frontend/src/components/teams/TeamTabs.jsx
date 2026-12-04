import { useId, useRef, useState } from 'react'
import '../../styles/teams/TeamTabs.css'

const tabs = [
    { id: 'results', label: 'Results' },
    { id: 'fixtures', label: 'Fixtures' },
    { id: 'standings', label: 'Standings' },
    { id: 'stats', label: 'Season stats' },
]

function TeamTabs({ results, fixtures, standings, stats }) {
    const [activeTab, setActiveTab] = useState('results')
    const instanceId = useId()
    const buttonRefs = useRef([])

    const panels = { results, fixtures, standings, stats }

    function handleKeyDown(event, index) {
        let nextIndex

        switch (event.key) {
            case 'ArrowRight':
                nextIndex = (index + 1) % tabs.length
                break
            case 'ArrowLeft':
                nextIndex = (index - 1 + tabs.length) % tabs.length
                break
            case 'Home':
                nextIndex = 0
                break
            case 'End':
                nextIndex = tabs.length - 1
                break
            default:
                return
        }

        event.preventDefault()
        setActiveTab(tabs[nextIndex].id)
        buttonRefs.current[nextIndex]?.focus()
    }

    return (
        <div className="team-tabs">
            <div
                className="team-tabs__navigation"
                role="tablist"
                aria-label="Team information"
            >
                {tabs.map((tab, index) => (
                    <button
                        key={tab.id}
                        ref={(element) => {
                            buttonRefs.current[index] = element
                        }}
                        id={`${instanceId}-tab-${tab.id}`}
                        type="button"
                        role="tab"
                        className="team-tabs__tab"
                        aria-selected={activeTab === tab.id}
                        aria-controls={`${instanceId}-panel-${tab.id}`}
                        tabIndex={activeTab === tab.id ? 0 : -1}
                        onClick={() => setActiveTab(tab.id)}
                        onKeyDown={(event) => handleKeyDown(event, index)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {tabs.map((tab) => (
                <div
                    key={tab.id}
                    id={`${instanceId}-panel-${tab.id}`}
                    role="tabpanel"
                    aria-labelledby={`${instanceId}-tab-${tab.id}`}
                    hidden={activeTab !== tab.id}
                    tabIndex={0}
                    className="team-tabs__panel"
                >
                    {panels[tab.id]}
                </div>
            ))}
        </div>
    )
}

export default TeamTabs