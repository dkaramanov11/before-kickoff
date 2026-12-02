import { useEffect, useState } from 'react'
import { getTeams } from '../../api/teamsApi.js'

export function useTeams() {
  const [teams, setTeams] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [requestVersion, setRequestVersion] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadTeams() {
      setIsLoading(true)
      setError(null)

      try {
        const data = await getTeams({
          signal: controller.signal,
        })

        if (!controller.signal.aborted) {
          setTeams(data)
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('Unable to load teams. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadTeams()

    return () => controller.abort()
  }, [requestVersion])

  function retry() {
    setRequestVersion((version) => version + 1)
  }

  return {
    teams,
    isLoading,
    error,
    retry,
  }
}