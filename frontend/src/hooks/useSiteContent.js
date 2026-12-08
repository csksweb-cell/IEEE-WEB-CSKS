import { useEffect, useState } from 'react'
import { fetchSiteContent } from '../lib/sanity'

const initialState = {
  data: null,
  status: 'loading',
  source: null,
}

export function useSiteContent() {
  const [state, setState] = useState(initialState)

  useEffect(() => {
    let active = true

    fetchSiteContent().then((result) => {
      if (!active) return

      if (import.meta.env.DEV && result.reason) {
        console.info(`[site-content] ${result.reason}`)
      }

      setState({
        data: result.data,
        status: result.status,
        source: result.source,
      })
    })

    return () => {
      active = false
    }
  }, [])

  return state
}
