import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import RedirectHandlerPresenter from './RedirectHandler.presenter'
import { getUrlByShortCode } from '../../services/url-service'

export default function RedirectHandlerContainer() {
  const { shortCode } = useParams()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const handleRedirect = async () => {
      if (!shortCode) {
        setError('Código inválido')
        setLoading(false)
        return
      }

      try {
        const urlData = await getUrlByShortCode(shortCode)

        if (!urlData) {
          setError('Link não encontrado')
          setLoading(false)
          return
        }

        // Redireciona para a URL original
        window.location.href = urlData.target
      } catch (err) {
        setError(err.message || 'Erro ao buscar link')
        setLoading(false)
      }
    }

    handleRedirect()
  }, [shortCode])

  return <RedirectHandlerPresenter loading={loading} error={error} />
}
