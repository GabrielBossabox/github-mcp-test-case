import { useState } from 'react'
import UrlShortenerPresenter from './UrlShortener.presenter'
import { createShortUrl, isValidUrl } from '../../services/url-service'

export default function UrlShortenerContainer() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)

  const handleSubmit = async () => {
    if (!url.trim()) {
      setError('Por favor, insira uma URL')
      return
    }

    if (!isValidUrl(url)) {
      setError('URL inválida. Use http:// ou https://')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const data = await createShortUrl(url)
      setResult(data)
      setError(null)
    } catch (err) {
      setError(err.message || 'Erro ao encurtar URL. Tente novamente.')
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <UrlShortenerPresenter
      url={url}
      setUrl={setUrl}
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
      result={result}
    />
  )
}
