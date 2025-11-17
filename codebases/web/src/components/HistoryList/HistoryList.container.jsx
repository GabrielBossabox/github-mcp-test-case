import { useState, useEffect } from 'react'
import HistoryListPresenter from './HistoryList.presenter'
import { getAllUrls } from '../../services/url-service'

export default function HistoryListContainer() {
  const [urls, setUrls] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchUrls = async () => {
      setLoading(true)
      setError(null)

      try {
        const data = await getAllUrls()
        setUrls(data)
      } catch (err) {
        setError(err.message || 'Erro ao carregar histórico. Tente novamente.')
      } finally {
        setLoading(false)
      }
    }

    fetchUrls()
  }, [])

  return <HistoryListPresenter urls={urls} loading={loading} error={error} />
}
